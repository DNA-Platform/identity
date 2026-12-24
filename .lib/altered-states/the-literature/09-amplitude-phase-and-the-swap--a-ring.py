"""Monte Carlo check (no project data): one frequency ring, image coefficients X complex Gaussian
(Rayleigh amplitudes), an unrelated change T (complex Gaussian or fixed amplitude), ring-level relative
size b = sqrt(E|T|^2 / E|X|^2).  M = X + T.  Amplitude swap M' = |X| exp(i arg M).

Reported per ring:
  gain_rms  = sqrt(E|M|^2 / E|X|^2)
  gain_amp  = E|M| / E|X|
  FRC       = Re E[M X*] / sqrt(E|M|^2 E|X|^2)              (m against x)
  rho_swap  = E[|X|^2 cos dphi] / E|X|^2                    (swapped picture against x, same ring)
  left      = E|M' - X|^2 / E|T|^2                          (fraction of the change's energy left)
  amp_part  = E(|M|-|X|)^2 / E|T|^2 ; phase_part = E[2|M||X|(1-cos dphi)] / E|T|^2  (sum to 1 exactly)
"""
import sys

import numpy as np

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
rng = np.random.default_rng(0)
N = 2_000_000


def cgauss(n):
    return (rng.standard_normal(n) + 1j * rng.standard_normal(n)) / np.sqrt(2.0)


def report(label, X, T):
    M = X + T
    aX, aM = np.abs(X), np.abs(M)
    cosd = np.real(M * np.conj(X)) / (aM * aX)
    eT = np.mean(np.abs(T) ** 2)
    eX = np.mean(aX**2)
    gain_rms = np.sqrt(np.mean(aM**2) / eX)
    gain_amp = np.mean(aM) / np.mean(aX)
    frc = np.mean(np.real(M * np.conj(X))) / np.sqrt(np.mean(aM**2) * eX)
    rho = np.mean(aX**2 * cosd) / eX
    left = np.mean(2 * aX**2 * (1 - cosd)) / eT
    amp_part = np.mean((aM - aX) ** 2) / eT
    phase_part = np.mean(2 * aM * aX * (1 - cosd)) / eT
    print(f"{label:34s} gain_rms {gain_rms:6.3f} gain_amp {gain_amp:6.3f} FRC {frc:6.3f} rho_swap {rho:6.3f} "
          f"left {left:6.3f} amp_part {amp_part:6.3f} phase_part {phase_part:6.3f} sum {amp_part+phase_part:6.3f}")


print("unrelated Gaussian change, Gaussian image ring:")
for b in [0.1, 0.3, 0.55, 0.75, 0.98, 1.0, 1.2, 1.5, 2.0, 3.0, 5.0, 10.0]:
    X = cgauss(N)
    T = b * cgauss(N)
    report(f"b={b:5.2f}  (2/b^2={2/b**2:7.3f})", X, T)

print()
print("unrelated fixed-amplitude change (uniform across the ring), Gaussian image ring:")
for b in [0.3, 0.55, 0.98, 1.0, 2.0, 5.0]:
    X = cgauss(N)
    T = b * np.exp(1j * rng.uniform(-np.pi, np.pi, N))
    report(f"b={b:5.2f}", X, T)

print()
print("zero-phase gain alpha plus unrelated Gaussian change n (T = alpha X + n G):")
for alpha, n in [(0.4, 0.0), (0.14, 0.0), (0.2256, 0.6767), (0.10, 0.30), (0.3, 0.5), (0.0, 0.98), (0.0, 0.547)]:
    X = cgauss(N)
    T = alpha * X + n * cgauss(N)
    inphase = (alpha**2 + n**2 / 2) / (alpha**2 + n**2)
    report(f"alpha={alpha:5.3f} n={n:5.3f} inph={inphase:4.2f}", X, T)

print()
print("pure displacement of d pixels at frequency f (dphi = 2 pi f d), Gaussian image ring:")
for f, d in [(0.03, 0.5), (0.05, 1.0), (0.1, 0.5), (0.2, 0.5), (0.2, 1.0)]:
    X = cgauss(N)
    T = X * (np.exp(1j * 2 * np.pi * f * d) - 1.0)
    report(f"f={f:4.2f} c/px d={d:3.1f} px", X, T)
