+++
title = "Head loss budget and net head"
description = "Between the reservoir and the turbine, water loses head at the entrance, the trash rack, every bend and valve, and by friction along the whole length. Free design calculator with graphs."
url = "/learn/design/head-loss-budget-and-net-head/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 50
weight = 51
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Between the reservoir and the turbine, water loses head at the entrance, the trash rack, every bend and valve, and by friction along the whole length. Friction usually dominates on long waterways; the small “local” losses matter on short ones.</p><p>Listing each loss shows where money spent on a smoother or wider waterway would help most.</p>
<p class="hd-eq">Local loss = K V² / 2g</p>
<p class="hd-eq">Friction h_f = L V² n² / R^(4/3), with R = D/4</p>
<p class="hd-eq">Net head = gross head − all losses</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 30</li><li>Diameter (m): 3</li><li>Length (m): 1500</li><li>Manning n (steel 0.012, concrete 0.014, shotcrete 0.025): 0.014</li><li>Gross head (m): 150</li><li>Entrance and trash rack K: 0.4</li><li>Number of bends: 3</li><li>K for each bend: 0.15</li><li>Valve and exit K: 0.3</li></ul><h3>Results</h3><ul><li>Water speed: <b>4.24 m/s</b></li><li>Friction loss: <b>7.77 m</b></li><li>Entrance and rack loss: <b>0.37 m</b></li><li>Bend losses: <b>0.41 m</b></li><li>Valve and exit loss: <b>0.28 m</b></li><li>Net head: <b>141 m</b></li><li>Share of head lost: <b>5.88 %</b></li></ul><h3>Step by step</h3><ol><li>V = 4.24 m/s, so V²/2g = 0.9181 m.</li><li>Friction = 1500 × 4.24² × 0.014² / (3/4)^(4/3) = 7.77 m.</li><li>Local losses = sum of K × V²/2g = 1.06 m.</li><li>Net head = 150 − 8.83 = 141.2 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Net head falls as the flow rises</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Line a shotcrete tunnel with concrete. How much head do you win back?</p></div>
</article>
