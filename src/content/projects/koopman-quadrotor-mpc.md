---
title: Koopman Operator Learning for Quadrotor Model Predictive Control
description: Learning a lifted linear model of a quadrotor from data, then using it inside a linear MPC to track an aggressive 3-D trajectory.
importance: 4
period: Jan 2026
affiliation: Aircraft Guidance and Control Theory (course) · Beijing Institute of Technology
methods: [Koopman operator, EDMD with control, SE(3) rigid-body dynamics, linear MPC as a quadratic program, dirty-derivative velocity estimation]
tools: [MATLAB, quadprog]
figures:
  - src: /assets/img/projects/koopman-3d.png
    caption: 3-D reference trajectory and the Koopman-MPC response.
  - src: /assets/img/projects/koopman-states.png
    caption: All 12 states — position, velocity, attitude and body rates — reference against MPC. Jumps in the attitude plots are angle wrap-around at ±π.
  - src: /assets/img/projects/koopman-edmd.png
    caption: EDMD training trajectories and lifted-model prediction against the true nonlinear response.
  - src: /assets/img/projects/koopman-inputs.png
    caption: Thrust and body-moment commands from the quadratic program.
  - src: /assets/img/projects/koopman-velocity.png
    caption: Dirty-derivative velocity estimate against the analytic derivative.
---

- Simulated **50 random-input trajectories** of the full nonlinear quadrotor model on SE(3) and
  identified a lifted linear predictor with **EDMD**, using observables built from the rotation
  matrix and angular velocity.
- Validated the predictor on 50 unseen inputs over 100-step horizons; the one-step training error
  was **4.2 mm** in position.
- Solved a **linear MPC as a quadratic program** in the lifted space (10-step horizon at 1 kHz) to
  track a fast, tumbling 3-D reference for 1.2 s; all 12 states follow the reference closely.
- Added a **dirty-derivative velocity estimator** for state feedback; it settles in about 0.2 s and
  stays within 0.016 m/s of the true velocity.

This reproduces and analyses an existing open-source Koopman-MPC quadrotor implementation; the
original controller design is not mine. My contributions are the analysis, the velocity-estimation
study, the report and the figures. All results are from simulation.
