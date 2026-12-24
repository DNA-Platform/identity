"""Check the closed form E[cos dphi] = ((1+b) E(k) + (1-b) K(k)) / pi, k = 2 sqrt(b)/(1+b), against direct integration."""
import math
import numpy as np

def KE(k):
    a, b, c = 1.0, math.sqrt(1.0 - k * k), k
    s, p = 0.5 * c * c, 0.5
    for _ in range(60):
        a, b, c = 0.5 * (a + b), math.sqrt(a * b), 0.5 * (a - b)
        p *= 2.0
        s += p * c * c
        if abs(c) < 1e-17:
            break
    K = math.pi / (2.0 * a)
    return K, K * (1.0 - s)

N = 4_000_000
theta = -np.pi + (np.arange(N) + 0.5) * (2 * np.pi / N)
E = np.exp(1j * theta)
for b in [0.1, 0.3, 0.55, 0.9, 0.98, 1.05, 1.074, 1.5, 2.0, 5.0]:
    z = 1.0 + b * E
    direct = float(np.mean(z.real / np.abs(z)))
    k = 2.0 * math.sqrt(b) / (1.0 + b)
    K, Ee = KE(k)
    closed = ((1.0 + b) * Ee + (1.0 - b) * K) / math.pi
    print(f"b={b:6.3f}  direct={direct:.6f}  closed={closed:.6f}  f={2*(1-closed)/b**2:.5f}")
