+++
title = "HEC-14 notes 10: extra roughness"
description = "Raising Manning n with rings or bars inside a culvert to slow the flow."
url = "/learn/hydraulics/ed-increased-resistance/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 76
weight = 76
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A rougher barrel flows **slower and deeper**. Instead of forcing jumps, we simply add friction with small rings or bars.

</div>

<div class="tcard">

## Three kinds of flow over roughness
<svg class="em-svg" viewBox="0 0 440 120" role="img" aria-label="Closely spaced, medium spaced and widely spaced roughness elements" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 85H420"/><path d="M30 85V68M48 85V68M66 85V68M84 85V68M102 85V68" stroke="#e8590c" stroke-width="5"/><path d="M170 85V68M215 85V68M260 85V68" stroke="#e8590c" stroke-width="5"/><path d="M310 85V68M400 85V68" stroke="#e8590c" stroke-width="5"/><g stroke="none" fill="currentColor" font-size="13"><text x="28" y="108">quasi-smooth</text><text x="170" y="108">hyperturbulent</text><text x="315" y="108">isolated</text></g></svg>

- **Quasi-smooth:** bars very close (L/h about 2). The water skims over the gaps. Little extra friction.
- **Hyperturbulent:** medium spacing. Wakes overlap.
- **Isolated roughness:** wide spacing. Each element acts alone, and friction falls as they move apart.

So there is a best spacing, neither too close nor too far.

</div>

<div class="tcard">

## Round pipes
Isolated roughness:

<p class="hd-eq">n<sub>IR</sub> = n (D<sub>i</sub>/D)^(1/6) [1 + 67.2 C<sub>D</sub> (L<sub>r</sub>/P)(h/L)]^(1/2)</p>

Hyperturbulent:

<p class="hd-eq">n<sub>HT</sub> = 0.0898 D<sub>i</sub>^(1/6) / [2 log(r<sub>i</sub>/L) + 1.75]</p>

Di is the diameter inside the rings, ri = Di/2, CD = 1.9 for sharp edges, and Lr/P is the share of the perimeter covered (1 for full rings). Work out both and take the **lower** n.

| Design limit | Range | Start with |
|---|---|---|
| L/Di | 0.5 to 1.5 | 1.0 to 1.1 |
| h/Di | 0.05 to 0.10 | 0.06 |

The ring height follows from h = D / (2 + Di/h). Use at least five rings; the first may be double height.

</div>

<div class="tcard">

## Worked example
A 1.5 m concrete pipe (n = 0.013) with full rings 0.1 m high.


<p class="out-label">Results</p>

```text
inside diameter 1.30 m, spacing 1.49 m
n isolated = 0.039   n hyperturbulent = 0.091   use 0.039
```

The roughness is about three times that of plain concrete. Then check the normal velocity, and check that the pipe can still carry the flood with the smaller inside diameter.

</div>

<div class="tcard">

## Box culverts
The same idea applies with bars on the floor, spaced at L/h = 10, on slopes up to 6%. HEC-14 keeps h/Ri between 0.1 and 0.4, slots no wider than h/2, at least five rows, and a first row of double height.

</div>

<div class="tcard">

## HEC-14 7.2.1: circular culverts
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-7-7.png" loading="lazy" alt="HEC-14 Figure 7.7: rings used to increase resistance"><figcaption>HEC-14 Figure 7.7: rings used to increase resistance</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-7-6.png" loading="lazy" alt="HEC-14 Figure 7.6: flow regimes in rough pipes"><figcaption>HEC-14 Figure 7.6: flow regimes in rough pipes</figcaption></figure>
**7.2.1.1** isolated roughness and **7.2.1.2** hyperturbulent flow use the two formulas above. **7.2.1.3** the boundary between them is where they give equal n, so compute both and take the lower.

Procedure: confirm inlet control; find normal depth and velocity of the smooth pipe; choose L/D<sub>i</sub> and h/D<sub>i</sub>; compute n; find the new normal depth and velocity; check the capacity of the inside diameter at the inlet of the rough section.

</div>

<div class="tcard">

## HEC-14 7.2.2: box culverts
Two values are used: a low n for velocity and a high n for depth (capacity).

<p class="hd-eq">n<sub>IR</sub> = n (1 + 200 (h/L)(L<sub>r</sub>/P))^0.5   (L/h = 12, low)</p>
<p class="hd-eq">n<sub>IR</sub> = n (1 + 390 (h/L)(L<sub>r</sub>/P))^0.5   (L/h = 12, high)</p>

The design uses L/h = 10, where HEC-14 interpolates between the isolated and hyperturbulent expressions (equations 7.21 to 7.23). The number of rows needed is

<p class="hd-eq">N = [g B (y<sub>n</sub>² − y<sub>i</sub>²) + 2Q (V<sub>n</sub> − V<sub>i</sub>)] / (C<sub>D</sub> A<sub>f</sub> V<sub>w</sub>²),  V<sub>w</sub> = (V<sub>n</sub> + V<sub>i</sub>)/6</p>

with y<sub>n</sub>, V<sub>n</sub> the smooth values and y<sub>i</sub>, V<sub>i</sub> the rough ones; use at least five.

**HEC-14 example.** y<sub>i</sub> = 0.78 m, h = 0.10 m, V<sub>i</sub> = 2.98 m/s, 26 rows over 25 m.

</div>

<div class="tcard">

## The idea compared with tumbling flow
Here the elements are smaller. The flow does not fall and jump at each one; it simply meets more friction, runs deeper and slower. It works on any slope, but it cannot force the velocity as low as tumbling flow does.

</div>

<div class="tcard">

## The price: depth
Slower water needs more area. The rough part must be checked for capacity, and may need a larger section than the smooth barrel.


<p class="out-label">Results</p>

```text
n = 0.013: depth 0.42 m, velocity 8.35 m/s
n = 0.03: depth 0.75 m, velocity 4.65 m/s
n = 0.05: depth 1.10 m, velocity 3.18 m/s
```

</div>

<div class="tcard">

## Choosing the element geometry
| Ratio | Effect |
|---|---|
| Small h/D | little resistance, little loss of capacity |
| Large h/D | strong resistance, loss of capacity |
| Close spacing (L/h small) | quasi-smooth flow: the water skims over |
| Wide spacing | isolated wakes: each element acts alone |

The strongest resistance lies between, where wakes reach the surface (hyperturbulent flow).

</div>

<div class="tcard">

## Design check list
1. Inlet control confirmed.
2. Smooth-barrel depth and velocity known.
3. Roughness chosen and n computed by the governing formula.
4. New depth fits under the soffit with air space.
5. Capacity of the reduced opening at the first ring is enough.
6. Enough rows for the flow to reach the new depth.


<details><summary>What happens to velocity when n doubles on a steep barrel?</summary>

Velocity falls, by roughly a third, and depth rises.

</details>


<details><summary>Why at least five rows?</summary>

The flow needs distance to reach the new, slower state.

</details>

</div>

<div class="tcard">

## Common mistakes
- Slowing the flow but not checking the capacity.
- Spacing the bars too closely.
- Using a design value of n below the smooth-barrel value.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Very closely spaced bars give…</p><button type="button" data-ok>Little extra friction</button><button type="button">The most friction</button><button type="button">A hydraulic jump at each bar</button><p class="quiz-why" hidden>The flow skims across the tops.</p></div>

<div class="quiz-q"><p>When the two formulas give different n, use…</p><button type="button" data-ok>The lower one</button><button type="button">The higher one</button><button type="button">Their sum</button><p class="quiz-why" hidden>The lower value shows which kind of flow exists.</p></div>

<div class="quiz-q"><p>Rings reduce the pipe's…</p><button type="button" data-ok>Inside diameter, so capacity must be checked</button><button type="button">Length</button><button type="button">Slope</button><p class="quiz-why" hidden>They take up space.</p></div>

</div>

<div class="tcard">

## In short
- More friction means slower, deeper flow.
- Spacing decides the regime.
- Always check capacity.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Section 7.2.
- Morris, H. M. (1963, 1968, 1969). Roughness and energy dissipation in steep channels and chutes.
- Powell, R. W. (1946). Flow in a channel of definite roughness. Trans. ASCE.
- American Concrete Pipe Association (1972). Culvert velocity reduction by internal energy dissipators.

</div>

</article>
