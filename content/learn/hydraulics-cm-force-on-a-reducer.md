+++
title = "Flow laws 22: force on a reducer"
description = "The axial force on a pipe reducer from pressure at both ends and the change in momentum."
url = "/learn/hydraulics/cm-force-on-a-reducer/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 48
weight = 48
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Both ends are inside the pipe line, so both have pressure.

<p class="hd-eq">F on reducer = p₁ A₁ − p₂ A₂ − ρ Q (V₂ − V₁)</p>

</div>

<div class="tcard">

## Worked example
A reducer from 600 mm to 400 mm carries 0.8 m³/s. Measured pressures: 200 kPa upstream and 182 kPa downstream.


<p class="out-label">Results</p>

```text
V1 = 2.83 m/s,  V2 = 6.37 m/s
pressure difference of forces = 33.7 kN
momentum term = 2.8 kN
force on the reducer, downstream = 30.8 kN
```

Here pressure dominates. In high-velocity fittings the momentum term matters more. Anchor or restrain the fitting for this force: see [thrust at a reducer](/learn/design/thrust-at-a-reducer/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>With no flow but the same pressure, is there a force?</p><button type="button" data-ok>Yes, from the difference in areas</button><button type="button">No</button><p class="quiz-why" hidden>p(A₁ − A₂) remains.</p></div>

<div class="quiz-q"><p>The momentum term here…</p><button type="button" data-ok>Reduces the downstream force</button><button type="button">Increases it</button><p class="quiz-why" hidden>Accelerating the water takes part of the pressure force.</p></div>

</div>

</article>
