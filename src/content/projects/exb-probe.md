---
title: E×B Probe for Ion-Velocity Diagnostics of Electric-Propulsion Plasmas
description: A modular Wien-filter probe that separates the ion charge states in a Hall-thruster plume by their velocity.
category: research
importance: 1
period: Sep 2025 – present
affiliation: High-Power Electric Propulsion Lab, Beijing Institute of Technology · Supervisor Prof. Zhang Zhe
methods: [Wien-filter (E×B) velocity selection, electrostatic and magnetostatic field modelling, ion trajectory tracing]
tools: [SolidWorks, COMSOL Multiphysics]
status: Ongoing — measured spectra are unpublished
figures:
  - src: /assets/img/research/exb-iso.png
    caption: The probe assembly with the housing shown transparent — magnet pair and filter electrodes inside, entrance collimator on the left, drift tube and collector on the right.
  - src: /assets/img/research/exb-assembly-labelled.png
    caption: Labelled assembly — entrance collimator, magnets, electrodes, drift tube and cone collector.
  - src: /assets/img/research/exb-section.png
    caption: Side section through the filter — the two permanent magnets above and below the electrode gap.
  - src: /assets/img/research/exb-closed.png
    caption: Closed housing with the collimator and collector tubes, as prepared for manufacture.
  - src: /assets/img/research/exb-trajectories.png
    caption: Simulated ion trajectories through the filter — only ions at the selected velocity pass straight to the collector; slower or faster ions are deflected into the walls.
  - src: /assets/img/research/exb-bfield-2.png
    caption: Simulated magnetic flux density and field lines across the filter section.
  - src: /assets/img/research/exb-efield-2.png
    caption: Simulated electric field between the deflection plates.
  - src: /assets/img/research/exb-side-field.png
    caption: Field distribution along the length of the filter section.
  - src: /assets/img/research/exb-axial-section.png
    caption: Cross-section looking along the probe axis, with the drift-tube outline at the centre.
  - src: /assets/img/research/exb-sim-model.png
    caption: Simplified probe geometry used for the field simulation.
links:
  - label: Related analysis — matrix model of the probe response
    href: /projects/exb-matrix-analysis/
---

A Hall thruster plume contains Xe⁺, Xe²⁺ and Xe³⁺ ions. An E×B probe crosses an electric and a
magnetic field so that only ions with velocity _v = E/B_ reach the collector; sweeping the plate
voltage at a fixed magnetic field turns the beam into a velocity spectrum, one peak per charge state.

I designed the probe with interchangeable entrance collimators, drift tubes, filter electrodes and a
cone collector, so resolution and signal can be traded in the experiment, and prepared the full
drawing set for fabrication. COMSOL models of the electric and magnetic fields, and particle tracing
of a mixed xenon beam, were used to tune the geometry so that the selected ions travel straight to
the collector while the rest are filtered out. The planned test sweeps the plate voltage from 40 V
to 220 V in front of a Hall thruster, with magnetic-field mapping and sensitive collector-current
measurement.
