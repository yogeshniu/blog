+++
title = "Flow laws 24: sudden expansion"
description = "Momentum gives the pressure rise where a pipe suddenly widens, and shows that energy is lost."
url = "/learn/hydraulics/cm-sudden-expansion/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 50
weight = 50
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Water leaves the small pipe as a jet and spreads into the large one. Take the control volume from just inside the large pipe at the step to where the flow is even again. The pressure on the step face is taken as equal to p₁.

<p class="hd-eq">(p₁ − p₂) A₂ = ρ Q (V₂ − V₁)</p>
<p class="hd-eq">so p₂ − p₁ = ρ V₂ (V₁ − V₂)</p>

<svg class="em-svg" viewBox="0 0 420 160" role="img" aria-label="Sudden expansion with eddies in the corners" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 55H150V20H400M20 105H150V140H400"/><path d="M30 80H140C220 80 260 55 390 45M140 80C220 80 260 105 390 115" stroke="#1c7ed6"/><path d="M165 35Q195 25 190 45Q180 55 165 42M165 125Q195 135 190 115Q180 105 165 118" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="14"><text x="60" y="72">V₁</text><text x="350" y="85">V₂</text><text x="195" y="38">eddies</text></g></svg>

</div>

<div class="tcard">

## Worked example
V₁ = 6 m/s, area ratio A₂/A₁ = 3.


<p class="out-label">Results</p>

```text
V2 = 2 m/s
pressure rise p2 − p1 = 8 kPa
loss of head (V1−V2)²/2g = 0.82 m
```

The loss formula (V₁ − V₂)²/2g, due to Borda and Carnot, comes from comparing this momentum result with an energy balance.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Across a sudden expansion the pressure…</p><button type="button" data-ok>Rises</button><button type="button">Falls</button><p class="quiz-why" hidden>The flow slows, so momentum needs a higher pressure behind.</p></div>

<div class="quiz-q"><p>Where is the energy lost?</p><button type="button" data-ok>In the eddies</button><button type="button">In the pipe wall</button><p class="quiz-why" hidden>Mixing turns it to heat.</p></div>

</div>

</article>
