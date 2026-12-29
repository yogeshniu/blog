+++
title = "Hydraulic jump (rapidly varied flow)"
description = "A hydraulic jump turns supercritical flow into subcritical flow over a short length, losing energy. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/hydraulic-jump-rapidly-varied-flow/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 3
weight = 4
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A <b>hydraulic jump</b> turns supercritical flow into subcritical flow over a short length, losing energy. Momentum is conserved, energy is not. The jump type follows the incoming Froude number: undular (1–1.7), weak (1.7–2.5), oscillating (2.5–4.5), steady (4.5–9), strong (above 9).</p>
<p class="hd-eq">Rectangle: y₂/y₁ = (√(1 + 8F₁²) − 1) / 2</p>
<p class="hd-eq">ΔE = (y₂ − y₁)³ / (4 y₁ y₂)</p>
<p class="hd-eq">Any section: M(y₁) = M(y₂)</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="v5gXfyViGIE" title="Hydraulic jump demonstration" >}}

<p class="flow-cap">Hydraulic jump demonstration, by Ashe S on YouTube (2:30)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Channel shape: Trapezium</li>
<li>Bed width b (m): 5</li>
<li>Side slope z (H per 1 V): 1.5</li>
<li>Pipe diameter (circular only, m): 2</li>
<li>Discharge Q (m³/s): 20</li>
<li>Depth before the jump (m): 0.4</li>
</ul><h3>Results</h3><ul>
<li>Froude number F₁: <b>4.74</b></li>
<li>Depth after the jump: <b>2.14 m</b></li>
<li>Energy head lost: <b>2.26 m</b></li>
<li>Share of energy lost: <b>50.6 %</b></li>
<li>Power dissipated: <b>443 kW</b></li>
<li>Jump length (about 6 × y₂): <b>12.8 m</b></li>
</ul>
<h3>Step by step</h3><ol><li>Froude number before: F₁ = 4.743.</li><li>Specific force before: M₁ = Q²/(gA₁) + A₁ȳ₁ = 18.635 m³.</li><li>Find the subcritical depth with the same M: y₂ = 2.138 m (M₂ = 18.635 m³).</li><li>Energy: E₁ = 4.463 m, E₂ = 2.204 m. The difference is turned into turbulence and heat.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Depth after the jump against depth before</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Reduce y₁ step by step and watch the Froude number pass 4.5 and 9. Where does the jump lose more than half its energy?</p></div>
</article>
