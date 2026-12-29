+++
title = "HEC-14 notes 13: USBR III and IV"
description = "Chute blocks, baffle blocks and end sills of the USBR Type III and IV basins."
url = "/learn/hydraulics/ed-usbr-3-and-4/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 79
weight = 79
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Blocks make a basin shorter and the jump steadier. The US Bureau of Reclamation tested standard shapes. Keep their proportions.

</div>

<div class="tcard">

## The parts
<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Stilling basin with chute blocks, baffle blocks and an end sill" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 35H80L140 115H360L370 100H385L400 115M400 115H420"/><path d="M128 99l24 0 0 16-12 0z" fill="#e8590c" stroke="#e8590c"/><path d="M220 115V85h10l18 30z" fill="#e8590c" stroke="#e8590c"/><path d="M360 115l12-20h14v20z" fill="#e8590c" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="100" y="88">chute block</text><text x="200" y="75">baffle block</text><text x="330" y="85">end sill</text></g></svg>

</div>

<div class="tcard">

## Which one
| | USBR III | USBR IV |
|---|---|---|
| Fr₁ range | 4.5 to 17 | 2.5 to 4.5 |
| Parts | chute blocks, baffles, end sill | chute blocks, end sill |
| Factor C for y₂ | 1.0 (not below 0.85) | 1.1 |
| Basin length L<sub>B</sub> | about 2.7 y₂ | about 6 y₂ |
| Limits | unit discharge to 18.6 m³/s per m, entry velocity to 18.3 m/s | vertical side walls |

</div>

<div class="tcard">

## Dimensions
| Element | USBR III | USBR IV |
|---|---|---|
| Chute block height | y₁ (at least 0.2 m) | 2 y₁, top sloping 5° |
| Number of chute blocks | W<sub>B</sub> / (2 y₁) | W<sub>B</sub> / (2.625 y₁) |
| Chute block width | W<sub>B</sub> / (2 N) | W<sub>B</sub> / (3.5 N), not above y₁ |
| Gap between chute blocks | same as width | 2.5 × width |
| Baffle height h₃ | y₁ (0.168 Fr₁ + 0.58) | none |
| Number of baffles | W<sub>B</sub> / (1.5 h₃) | none |
| Baffle position | 0.8 y₂ after the chute blocks | none |
| End sill height | y₁ (0.0536 Fr₁ + 1.04) | y₁ (0.0536 Fr₁ + 1.04) |

</div>

<div class="tcard">

## Worked example: USBR III
W<sub>B</sub> = 3.0 m, y₁ = 0.322 m, Fr₁ = 6.9.


<p class="out-label">Results</p>

```text
y2 = 2.99 m, basin length about 8.1 m
5 chute blocks, 0.32 m high, 0.30 m wide
4 baffles, 0.56 m high, 0.38 m wide, 2.4 m after the chute blocks
end sill 0.45 m high
```

The free jump basin needed about 19 m of floor at a similar site. The Type III needs about 8 m.

</div>

<div class="tcard">

## About the Type IV
At low Froude numbers the jump is weak and sensitive to tailwater, so HEC-14 asks for at least 110% of the sequent depth. Some waves will still travel downstream.

</div>

<div class="tcard">

## Common mistakes
- Moving the baffles: too far upstream makes waves, too far downstream lengthens the basin.
- Rounding the block corners, which reduces the dissipation.
- Using either basin outside its Froude range.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Fr₁ = 3.5 suggests…</p><button type="button" data-ok>USBR IV</button><button type="button">USBR III</button><button type="button">No jump possible</button><p class="quiz-why" hidden>IV covers 2.5 to 4.5.</p></div>

<div class="quiz-q"><p>Which basin is shorter at high Froude numbers?</p><button type="button" data-ok>USBR III</button><button type="button">Free jump basin</button><button type="button">Both the same</button><p class="quiz-why" hidden>About 2.7 y₂ against about 6 y₂.</p></div>

<div class="quiz-q"><p>Baffle blocks should have…</p><button type="button" data-ok>Sharp corners</button><button type="button">Rounded corners</button><button type="button">No face to the flow</button><p class="quiz-why" hidden>Rounding reduces energy loss.</p></div>

</div>

<div class="tcard">

## In short
- III: strong jumps, short basin.
- IV: weak jumps, extra tailwater.
- Follow the tested proportions.

</div>

</article>
