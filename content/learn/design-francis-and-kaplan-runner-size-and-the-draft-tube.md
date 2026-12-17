+++
title = "Francis and Kaplan runner size and the draft tube"
description = "At medium and low heads the runner sits full of water and works with both pressure and speed: the Francis turbine and, for low heads, the Kaplan… Free design calculator with graphs."
url = "/learn/design/francis-and-kaplan-runner-size-and-the-draft-tube/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 54
weight = 55
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>At medium and low heads the runner sits full of water and works with both pressure and speed: the <b>Francis</b> turbine and, for low heads, the <b>Kaplan</b> with adjustable blades. A first runner diameter comes from formulas fitted to hundreds of built machines.</p><p>Below the runner, the <b>draft tube</b> widens gradually. It slows the water and recovers head that would otherwise be thrown away into the tailrace.</p>
<p class="hd-eq">Specific speed n_s = N √P / H^(5/4)  (P in kW)</p>
<p class="hd-eq">Francis outlet D = 84.5 (0.31 + 0.0025 n_s) √H / N</p>
<p class="hd-eq">Kaplan D = 84.5 (0.79 + 0.0016 n_s) √H / N</p>
<p class="hd-eq">Draft tube recovery = η_d (V₂² − V₃²) / 2g</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 40</li><li>Net head (m): 80</li><li>Rotating speed (rpm): 300</li><li>Runner type: Francis</li><li>Speed leaving the runner (m/s): 7</li><li>Speed leaving the draft tube (m/s): 2</li><li>Draft tube efficiency: 0.8</li></ul><h3>Results</h3><ul><li>Turbine power: <b>28.3 MW</b></li><li>Specific speed: <b>211</b></li><li>Runner diameter: <b>2.11 m</b></li><li>Head recovered by the draft tube: <b>1.83 m</b></li><li>Extra power from that: <b>648 kW</b></li></ul><h3>Step by step</h3><ol><li>P = 9.81 × 40 × 80 × 0.9 = 28,252.8 kW.</li><li>n_s = 300 × √28,252.8 / 80^1.25 = 210.8.</li><li>Put n_s into the diameter formula for the chosen type.</li><li>Recovered head = 0.8 × (7² − 2²) / 19.62 = 1.83 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A faster machine has a smaller runner</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Remove the draft tube (V3 = V2). How much power is lost?</p></div>
</article>
