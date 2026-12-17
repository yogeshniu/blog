+++
title = "Head loss at a Y branch (bifurcation)"
description = "One penstock often splits to feed two turbines. Free design calculator with graphs."
url = "/learn/design/head-loss-at-a-y-branch-bifurcation/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 126
weight = 127
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>One penstock often splits to feed two turbines. The splitting piece, a <b>bifurcation</b> or wye, is a difficult shape: it must be strong, and it disturbs the flow.</p><p>Its loss coefficient depends on angle and shape and comes from charts or model tests. A smooth, narrow angle loses least.</p>
<p class="hd-eq">Loss h = K V² / 2g (V in the main pipe)</p>
<p class="hd-eq">Branch flow = total / 2 for equal units</p>
<p class="hd-eq">Power lost = ρ g Q h</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Total flow (m³/s): 20</li><li>Main diameter (m): 2.4</li><li>Branch diameter (m): 1.7</li><li>Loss coefficient: 0.25</li><li>Hours a year: 5000</li><li>Value of energy (US$/kWh): 0.07</li></ul><h3>Results</h3><ul><li>Speed in main pipe: <b>4.42 m/s</b></li><li>Speed in each branch: <b>4.41 m/s</b></li><li>Head lost: <b>0.25 m</b></li><li>Energy lost a year: <b>215 MWh</b></li><li>Money lost a year: <b>15,050 US$</b></li></ul><h3>Step by step</h3><ol><li>V = 4.42 m/s.</li><li>h = 0.25 × 4.42² / 19.62 = 0.249 m.</li><li>Energy = 9.81 Q h × 0.88 × 5000 h.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Yearly loss against coefficient</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Is it worth paying more for a better shape with K = 0.15?</p></div>
</article>
