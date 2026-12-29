+++
title = "Flow laws 26: force on a sluice gate"
description = "The push on a gate from depths measured on both sides, using momentum."
url = "/learn/hydraulics/cm-force-on-a-sluice-gate/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 52
weight = 52
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Per metre of width, with hydrostatic pressure at both sections:

<p class="hd-eq">F = ½γ (y₁² − y₂²) − ρ q (V₂ − V₁)</p>

<svg class="em-svg" viewBox="0 0 420 170" role="img" aria-label="Sluice gate with deep water upstream and a shallow fast stream below" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 150H400"/><path d="M200 15V115" stroke-width="7"/><path d="M20 35H197M203 135C240 125 260 122 400 122" stroke="#1c7ed6"/><path d="M80 90H140M130 83L143 90L130 97M300 137H360M350 131L362 137L350 143" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="70">y₁ deep, slow</text><text x="270" y="110">y₂ shallow, fast</text><text x="212" y="30">gate</text></g></svg>

</div>

<div class="tcard">

## Worked example
y₁ = 2.0 m, y₂ = 0.4 m, q = 2.29 m²/s, under a gate opened 0.65 m.


<p class="out-label">Results</p>

```text
V1 = 1.15 m/s,  V2 = 5.72 m/s
pressure part = 18.84 kN/m,  momentum part = 10.49 kN/m
force on the gate = 8.35 kN per metre
hydrostatic estimate on the wetted face = 8.94 kN/m
```

The force is a little **less** than the hydrostatic estimate, because the pressure falls towards the opening.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Friction on the bed between the sections is…</p><button type="button" data-ok>Neglected, as the reach is short</button><button type="button">The main force</button><p class="quiz-why" hidden>The assumption should be stated.</p></div>

<div class="quiz-q"><p>Closing the gate fully makes the force…</p><button type="button" data-ok>The still-water value ½γy₁² (dry downstream)</button><button type="button">Zero</button><p class="quiz-why" hidden>No momentum change and no water behind.</p></div>

</div>

</article>
