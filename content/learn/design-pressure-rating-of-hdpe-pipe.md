+++
title = "Pressure rating of HDPE pipe"
description = "Small hydro in the hills often uses black HDPE pipe: light, flexible, welded by heat and carried up slopes by hand. Free design calculator with graphs."
url = "/learn/design/pressure-rating-of-hdpe-pipe/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 136
weight = 137
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Small hydro in the hills often uses black <b>HDPE</b> pipe: light, flexible, welded by heat and carried up slopes by hand. Its wall is described by the SDR, diameter divided by thickness.</p><p>Plastic weakens with temperature and time, so the rating includes a design factor.</p>
<p class="hd-eq">PN (bar) = 20 × MRS / (C × (SDR − 1))</p>
<p class="hd-eq">MRS = long-term strength (PE80: 8 MPa, PE100: 10 MPa)</p>
<p class="hd-eq">C ≥ 1.25 design factor; SDR = D / t</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Material: PE100</li><li>SDR: 17</li><li>Design factor: 1.25</li><li>Outside diameter (mm): 315</li><li>Static head on the pipe (m): 60</li><li>Surge allowance (%): 20</li></ul><h3>Results</h3><ul><li>Wall thickness: <b>18.5 mm</b></li><li>Pressure rating: <b>10.0 bar</b></li><li>Pressure with surge: <b>7.06 bar</b></li><li>Verdict: <b>suitable</b></li></ul><h3>Step by step</h3><ol><li>PN = 20 × 10 / (1.25 × (17 − 1)) = 10 bar.</li><li>Demand = 60 m × 1.2 = 7.06 bar.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Rating against SDR</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Which SDR do you need for 100 m of head?</p></div>
</article>
