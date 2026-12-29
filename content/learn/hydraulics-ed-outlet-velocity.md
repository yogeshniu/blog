+++
title = "HEC-14 notes 4: outlet velocity"
description = "How to find the culvert outlet depth and velocity on mild and steep slopes."
url = "/learn/hydraulics/ed-outlet-velocity/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 70
weight = 70
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Every dissipator design starts from the depth and velocity at the culvert outlet. Outlet velocities of 3 to 9 m/s are common.

<p class="hd-eq">V = Q / A</p>

So the real question is: **what is the flow area at the outlet?** It depends on whether the culvert slope is mild or steep.

</div>

<div class="tcard">

## Mild slope (outlet control)
<svg class="em-svg" viewBox="0 0 440 140" role="img" aria-label="Water surface drawing down to the brink depth at the outlet of a mild culvert" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 30H330M20 115H330"/><path d="M20 55Q220 55 330 80" stroke="#1c7ed6" stroke-width="3"/><path d="M330 80Q370 92 420 92" stroke="#1c7ed6"/><path d="M330 80V115M310 30V115" stroke-dasharray="5 4" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="338" y="110">y₀</text><text x="290" y="72">D</text><text x="370" y="80">TW</text></g></svg>

- If the outlet is **submerged**, the barrel flows full and the area is the full area.
- If it is not, use the higher of the **brink depth** yo (near critical depth) and the tailwater.

HEC-14 gives charts for yo, using Ku Q / (B D^1.5) for boxes and Ku Q / D^2.5 for pipes, with Ku = 1.811 in metric units. Using critical depth instead of the brink depth is acceptable, though it gives a slightly low velocity.

</div>

<div class="tcard">

## Critical depth
For a rectangular barrel:

<p class="hd-eq">y<sub>c</sub> = (q² / g)^(1/3),   where q = Q / B</p>


<p class="out-label">Results</p>

```text
q = 3.0 m²/s   yc = 0.972 m   critical velocity = 3.09 m/s
```

</div>

<div class="tcard">

## A bigger pipe helps only when submerged
For a full barrel, V goes with 1/D². HEC-14 shows that going from 914 to 1219 mm cuts a submerged outlet velocity by about 44%.


<p class="out-label">Results</p>

```text
914 to 1219 mm: velocity falls 44%
1219 to 1524 mm: velocity falls 36%
1524 to 1829 mm: velocity falls 31%
```

</div>

<div class="tcard">

## Steep slope (inlet control)
Here the flow inside the barrel is supercritical. Unless submerged, use the **normal depth** from Manning's equation:

<p class="hd-eq">Q = (1/n) A R^(2/3) S^(1/2)</p>


<p class="out-label">Results</p>

```text
concrete          n = 0.012: normal depth 0.63 m, velocity 4.01 m/s
corrugated metal  n = 0.024: normal depth 0.95 m, velocity 2.38 m/s
```

Q = 2.832 m³/s in a 1.524 m pipe at 1% slope. The rough pipe is deeper and slower. Its normal depth is about the critical depth (0.9 m), so HEC-14 treats it as exiting at critical depth, near 2.4 m/s.

</div>

<div class="tcard">

## HEC-14 3.1: culverts on mild slopes
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-3-1.png" loading="lazy" alt="HEC-14 Figure 3.1: A, B unsubmerged inlet; C, D submerged inlet"><figcaption>HEC-14 Figure 3.1: A, B unsubmerged inlet; C, D submerged inlet</figcaption></figure>
**3.1.1 Submerged outlet.** The whole barrel flows full. Only a larger barrel reduces the velocity.

| Diameter change | Velocity reduction in HEC-14 Table 3.1 |
|---|---|
| 914 to 1219 mm | 44% |
| 1219 to 1524 mm | 35% |
| 1524 to 1829 mm | 31% |

**3.1.2 Critical depth and tailwater.** Use the larger of the two. Critical depth in any shape satisfies Q² T / (g A³) = 1.

**3.1.3 Brink depth.** The depth right at the lip is a little below critical depth. Enter the chart with TW/D and the discharge ratio, then read y<sub>o</sub>/D.

<figure class="em-fig hec-fig"><img src="/img/hec14/fig-3-2.png" loading="lazy" alt="HEC-14 Figure 3.2: brink depth y_o at the outlet"><figcaption>HEC-14 Figure 3.2: brink depth y<sub>o</sub> at the outlet</figcaption></figure>

<figure class="em-fig hec-fig"><img src="/img/hec14/fig-3-3.png" loading="lazy" alt="HEC-14 Figure 3.3: brink depth for rectangular culverts"><figcaption>HEC-14 Figure 3.3: brink depth for rectangular culverts</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-3-4.png" loading="lazy" alt="HEC-14 Figure 3.4: brink depth for circular culverts"><figcaption>HEC-14 Figure 3.4: brink depth for circular culverts</figcaption></figure>

</div>

<div class="tcard">

## HEC-14 3.2: culverts on steep slopes
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-3-5.png" loading="lazy" alt="HEC-14 Figure 3.5: flow types in inlet control"><figcaption>HEC-14 Figure 3.5: flow types in inlet control</figcaption></figure>
**3.2.1 Submerged outlet:** full area. **3.2.2 Unsubmerged:** normal depth. **3.2.3 Broken-back culvert:** flattening the last part of the barrel can force a jump inside (lesson 11).

</div>

<div class="tcard">

## Worked example: a mild slope
HEC-14 compares a 900 mm and a 1200 mm corrugated pipe at 2.83 m³/s. The larger pipe lowers the outlet velocity from 4.4 to 2.95 m/s, a 32% reduction.

</div>

<div class="tcard">

## The whole calculation, step by step
1. Decide the control: is the flow limited at the inlet (steep slope) or by the barrel and tailwater (mild slope)?
2. Find the outlet depth for that case.
3. Compute the wetted area at that depth.
4. V = Q/A.
5. Compute Fr = V/√(g × A/T), where T is the water surface width.

</div>

<div class="tcard">

## Worked example: a box on a steep slope
Box 2.0 m wide, Q = 7 m³/s, slope 3%, n = 0.013. On a steep slope the outlet depth approaches normal depth.


<p class="out-label">Results</p>

```text
normal depth = 0.532 m, critical depth = 1.077 m
outlet velocity = 6.58 m/s, Froude = 2.88
```

Normal depth is below critical depth, which confirms that the slope is steep.

</div>

<div class="tcard">

## The same box with a rough barrel
Corrugated metal has n near 0.024. Repeating the calculation shows how much roughness alone can do.


<p class="out-label">Results</p>

```text
n = 0.013: depth 0.53 m, velocity 6.58 m/s
n = 0.018: depth 0.67 m, velocity 5.23 m/s
n = 0.024: depth 0.82 m, velocity 4.25 m/s
```

</div>

<div class="tcard">

## Why slope matters more than size on steep culverts
On a steep slope a wider barrel spreads the water thinner, but the velocity changes only a little. Roughness or internal dissipators are the effective tools there.


<details><summary>A pipe flows full: D = 1.2 m, Q = 3 m³/s. Find V.</summary>

A = π × 1.2²/4 = 1.131 m², so V = **2.65 m/s**.

</details>


<details><summary>Which gives a lower outlet velocity on a mild slope: high or low tailwater?</summary>

**High** tailwater: the outlet depth is greater, so the area is larger.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the full area when the pipe is only partly full.
- Expecting a larger pipe to slow flow on a steep slope. Normal velocity barely changes.
- Forgetting that tailwater can raise the outlet depth.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>On a steep, unsubmerged culvert, the outlet depth is taken as…</p><button type="button" data-ok>Normal depth</button><button type="button">The culvert height</button><button type="button">Zero</button><p class="quiz-why" hidden>The flow is supercritical and close to uniform by the outlet.</p></div>

<div class="quiz-q"><p>For a submerged outlet, a larger diameter…</p><button type="button" data-ok>Lowers the velocity</button><button type="button">Raises the velocity</button><button type="button">Has no effect</button><p class="quiz-why" hidden>The whole larger area carries the flow.</p></div>

<div class="quiz-q"><p>A rougher barrel gives…</p><button type="button">A faster, shallower flow</button><button type="button" data-ok>A slower, deeper flow</button><button type="button">The same flow</button><p class="quiz-why" hidden>Friction takes more energy.</p></div>

</div>

<div class="tcard">

## In short
- V = Q/A; the work is finding A.
- Mild slope: brink depth or tailwater. Steep slope: normal depth.
- Barrel roughness is itself a way to reduce velocity.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Chapter 3.
- Normann, J. M. et al. (2001). HDS 5, FHWA-NHI-01-020.
- FHWA (1961). Design Charts for Open-Channel Flow, HDS 3.

</div>

</article>
