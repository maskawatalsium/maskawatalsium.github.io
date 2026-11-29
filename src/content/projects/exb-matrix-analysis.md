---
title: Matrix Analysis for ExB Probe Ion-Velocity Reconstruction
description: Treating an ExB probe measurement as a linear inverse problem, and recovering the true ion velocity distribution from a blurred, noisy spectrum.
importance: 5
period: Dec 2025
affiliation: Matrix Analysis (course) · Beijing Institute of Technology
methods: [Paraxial ray tracing, SVD and conditioning, truncated SVD, Tikhonov regularisation, non-negative least squares, L-curve]
tools: [MATLAB]
figures:
  - src: /assets/img/projects/matrix-reconstruction.png
    caption: True ion velocity distribution, the blurred measured spectrum, and naive versus regularised reconstruction.
  - src: /assets/img/projects/matrix-response.png
    caption: Probe transmittance matrix for the nominal and the shortened geometry.
  - src: /assets/img/projects/matrix-svd.png
    caption: Singular-value spectrum and singular vectors — only 17 of 97 directions rise above the noise.
  - src: /assets/img/projects/matrix-broadening.png
    caption: Peak broadening and merging in a shorter probe.
  - src: /assets/img/projects/matrix-lambda.png
    caption: L-curve and reconstruction error against the regularisation parameter λ.
  - src: /assets/img/projects/matrix-resolution.png
    caption: Resolution matrices — what each method actually recovers.
  - src: /assets/img/projects/matrix-field-bias.png
    caption: Velocity bias from using the centre-line magnetic field instead of the effective field.
  - src: /assets/img/projects/matrix-cex.png
    caption: Charge-exchange attenuation of Xe⁺ and Xe²⁺ current with background pressure.
links:
  - label: The ExB probe this supports
    href: /research/#exb-probe
---

An ExB probe blurs the ion velocity distribution it measures. I wrote the measurement as

$$
\mathbf{g} = \mathbf{T}\,\mathbf{f} + \boldsymbol{\varepsilon},
$$

built the transmittance matrix **T** by paraxial ray tracing through the collimator, filter and
drift region, and compared ways of recovering **f** from a simulated Xe⁺/Xe²⁺ spectrum with 1 % noise.

| Method | IVDF error |
| --- | --- |
| Unregularised least squares | ~3,000 % (noise amplification) |
| Truncated SVD (r = 17) | 15.7 % |
| Tikhonov (second-difference, L-curve λ) | 13.4 % |
| **Tikhonov + non-negativity** | **7.0 %** |

- Only **17 of 97** singular directions are above the noise — a limit set by the probe geometry, not
  by the inversion method.
- Halving the probe length raises the condition number from about **88 to 660** and widens a
  2.4 km/s peak to **6.6 km/s**, merging the Xe²⁺ peak into the Xe⁺ tail.
- Using the centre-line magnetic field instead of the effective field under-reads velocity by
  **10.5 %**.

Results are from simulation with synthetic plume data, reproducing the method in my course report.
