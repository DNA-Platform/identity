"""Numeric check of a closed-form expectation (no project data, no files read or written).

One Fourier coefficient X = A0 (real, positive).  A change T = A0 * b * exp(i*theta), theta uniform.
M = X + T.  Amplitude swap: M' = |X| * exp(i*arg M).  Residual change M' - X.
Fraction of the change's energy left after the swap: f(b) = 2 * (1 - E[cos dphi]) / b^2.
"""
import math
import sys

import numpy as np

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

N = 400_000
theta = -np.pi + (np.arange(N) + 0.5) * (2 * np.pi / N)  # midpoint rule
E = np.exp(1j * theta)


def ecos(offset, n):
    """E[cos(arg(offset + n e^{i theta}))]"""
    z = offset + n * E
    return float(np.mean(z.real / np.abs(z)))


def meanamp(b):
    return float(np.mean(np.abs(1.0 + b * E)))


print("   b     E[cos]    f(b)     resid/|X|^2  rmsgain  meanampgain   2/b^2   series")
for b in [0.01, 0.1, 0.25, 0.5, 0.55, 0.75, 0.9, 0.98, 1.0, 1.02, 1.05, 1.07, 1.1, 1.15, 1.2, 1.5, 2, 3, 5, 10, 100]:
    e = ecos(1.0, b)
    if b < 1:
        s = 0.5 + 3 * b**2 / 32 + 5 * b**4 / 128
    else:
        s = (2 / b**2) * (1 - 1 / (2 * b) - 1 / (16 * b**3))
    print(f"{b:7.3f} {e:9.5f} {2*(1-e)/b**2:9.5f} {2*(1-e):9.5f}   {math.sqrt(1+b*b):8.4f} {meanamp(b):8.4f}   {2/b**2:10.5f} {s:9.5f}")

bs = np.linspace(0.90, 1.30, 801)
fs = np.array([2 * (1 - ecos(1.0, b)) / b**2 for b in bs])
i = int(np.argmax(fs))
print(f"peak f = {fs[i]:.5f} at b = {bs[i]:.4f};  f(1) = {2*(1-ecos(1.0,1.0)):.5f};  2 - 4/pi = {2-4/math.pi:.5f}")

print()
print("mixture T = alpha*X + N (|N| = n*A0, random angle):")
print(" alpha    n     rmsgain  E[cos]   resid/|T|^2  inphase_energy_fraction")
for alpha, n in [(0.0, 0.98), (0.0, 0.55), (0.2256, 0.6767), (0.4, 0.0), (0.14, 0.0), (0.3, 0.5), (0.1, 0.9), (0.08, 0.24)]:
    e = ecos(1.0 + alpha, n) if n > 0 else 1.0
    change = alpha**2 + n**2
    gain = math.sqrt((1 + alpha) ** 2 + n**2)
    inphase = (alpha**2 + n**2 / 2) / change
    print(f"{alpha:6.3f} {n:6.3f}  {gain:7.4f}  {e:7.4f}   {2*(1-e)/change:8.4f}     {inphase:6.3f}")
