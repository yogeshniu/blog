+++
title = "Flow laws 21: force on a nozzle"
description = "The pull on the bolts that hold a nozzle to a pipe."
url = "/learn/hydraulics/cm-force-on-a-nozzle/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 47
weight = 47
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

<p class="hd-eq">F on nozzle (along the flow) = p₁ A₁ − ρ Q (V₂ − V₁)</p>

The outlet is open to air, so p₂ = 0.

<svg class="em-svg" viewBox="0 0 400 140" role="img" aria-label="Nozzle at the end of a pipe with a jet leaving it" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 30H160L260 55M20 110H160L260 85"/><path d="M160 22V118" stroke-width="5"/><path d="M262 70H370M358 62L372 70L358 78" stroke="#1c7ed6" stroke-width="4"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="75">p₁, V₁</text><text x="290" y="55">V₂, p = 0</text><text x="125" y="134">bolts</text></g></svg>

</div>

<div class="tcard">

## Worked example
A 100 mm pipe ends in a 40 mm nozzle. The jet leaves at 25 m/s and the measured pressure at the flange is 310 kPa.


<p class="out-label">Results</p>

```text
Q = 31.4 L/s,  V1 = 4.0 m/s
pressure force p1·A1 = 2435 N
momentum increase ρQ(V2−V1) = 660 N
pull on the flange bolts = 1775 N
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The bolts are in…</p><button type="button" data-ok>Tension: the water tries to push the nozzle off</button><button type="button">Compression</button><p class="quiz-why" hidden>The pressure force exceeds the momentum term.</p></div>

<div class="quiz-q"><p>Which law gave V₁?</p><button type="button" data-ok>Continuity</button><button type="button">Momentum</button><p class="quiz-why" hidden>A₁V₁ = A₂V₂.</p></div>

</div>

</article>
