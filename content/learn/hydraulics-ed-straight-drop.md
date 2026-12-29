+++
title = "HEC-14 notes 20: straight drop"
description = "Drop structures that flatten a steep channel, with the straight drop basin."
url = "/learn/hydraulics/ed-straight-drop/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 86
weight = 86
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **drop structure** turns one steep channel into gentle reaches joined by vertical steps. The water never builds up an erosive speed along the reach, and each step has its own small basin.

</div>

<div class="tcard">

## The flow
<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Water falling over a drop, forming a pool under the nappe and a jump downstream" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 50H120V140H420"/><path d="M20 32Q100 32 120 38Q150 45 175 125" stroke="#1c7ed6" stroke-width="3"/><path d="M175 125Q190 135 215 132Q250 125 275 95Q300 85 420 88" stroke="#1c7ed6" stroke-width="3"/><path d="M120 105Q145 90 160 112" stroke="#1c7ed6"/><path d="M95 50V140" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="65" y="100">h₀</text><text x="150" y="160">L₁</text><text x="360" y="120">y₃</text><text x="30" y="25">y<tspan dy="3" font-size="10">c</tspan><tspan dy="-3"> at crest</tspan></text></g></svg>

</div>

<div class="tcard">

## The drop number
<p class="hd-eq">N<sub>d</sub> = q² / (g h₀³)</p>

For a flat apron:

<p class="hd-eq">L₁ = 4.30 h₀ N<sub>d</sub>^0.27 ,   y₁ = 1.0 h₀ N<sub>d</sub>^0.22</p>
<p class="hd-eq">y₂ = 0.54 h₀ N<sub>d</sub>^0.425 ,   y₃ = 1.66 h₀ N<sub>d</sub>^0.27</p>


<p class="out-label">Results</p>

```text
drop number 0.087
nappe lands 4.07 m from the wall, depth there 0.35 m
tailwater needed for the jump 1.57 m
```

If the tailwater is less than y₃, the jump moves away downstream. Then add blocks and a sill, or lower the apron.

</div>

<div class="tcard">

## The designed basin
The Saint Anthony Falls straight drop has floor blocks and an end sill. Limits: drop under 4.6 m, h₀/y<sub>c</sub> between 1 and 15, crest wider than 1.5 y<sub>c</sub>.

Everything follows from critical depth:

| Element | Size |
|---|---|
| Tailwater depth above basin floor | 2.15 y<sub>c</sub> |
| Block height | 0.8 y<sub>c</sub> |
| Block width and gap | 0.4 y<sub>c</sub>, blocking 50 to 60% of the width |
| Nappe landing to blocks | 0.8 y<sub>c</sub> |
| Blocks to end of basin | at least 1.75 y<sub>c</sub> |
| End sill | 0.4 y<sub>c</sub> |
| Wall top above tailwater | 0.85 y<sub>c</sub> |
| Paved approach upstream | 3 y<sub>c</sub> |

</div>

<div class="tcard">

## Worked example
Q = 7.1 m³/s over a 3.1 m crest.


<p class="out-label">Results</p>

```text
q = 2.29 m²/s, yc = 0.812 m
tailwater depth 1.75 m, blocks 0.65 m high and 0.32 m wide, sill 0.32 m
```

The distance to where the nappe lands, L₁, has its own equations in HEC-14; in this example the whole basin is about 5.2 m long.

</div>

<div class="tcard">

## Grates
Steel bars laid across the crest split the water into thin jets that fall through, which breaks up energy and keeps debris on top. Their length grows quickly for fast approach flow.

</div>

<div class="tcard">

## Common mistakes
- Using these equations for a supercritical approach.
- Not letting air under the falling sheet.
- A crest narrower than the channel with no smooth approach.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The drop number uses…</p><button type="button" data-ok>Unit discharge and drop height</button><button type="button">Pipe roughness</button><button type="button">Soil strength</button><p class="quiz-why" hidden>N<sub>d</sub> = q²/(g h₀³).</p></div>

<div class="quiz-q"><p>If tailwater is less than y₃, the jump…</p><button type="button" data-ok>Moves downstream out of the basin</button><button type="button">Moves up onto the crest</button><button type="button">Stops the flow</button><p class="quiz-why" hidden>Blocks, a sill or a lower floor are needed.</p></div>

<div class="quiz-q"><p>Block height is…</p><button type="button" data-ok>0.8 y<sub>c</sub></button><button type="button">5 y<sub>c</sub></button><button type="button">The drop height</button><p class="quiz-why" hidden>The whole design is scaled by critical depth.</p></div>

</div>

<div class="tcard">

## In short
- Drops replace slope with steps.
- Drop number for a flat apron.
- Blocks and sill shorten and steady the basin.

</div>

</article>
