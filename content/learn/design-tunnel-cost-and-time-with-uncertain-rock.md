+++
title = "Tunnel cost and time with uncertain rock"
description = "Nobody knows exactly what a tunnel will meet. Free design calculator with graphs."
url = "/learn/design/tunnel-cost-and-time-with-uncertain-rock/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 119
weight = 120
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Nobody knows exactly what a tunnel will meet. A good estimate does not give one number; it says how much of each rock class is expected and what each costs.</p><p>Comparing the expected case with a bad case shows the money that should be held in reserve. This is the idea behind a <b>geotechnical baseline report</b>.</p>
<p class="hd-eq">Expected cost = Σ length share × cost per metre × length</p>
<p class="hd-eq">Expected time = Σ length share × length / advance rate</p>
<p class="hd-eq">Bad case: shift length into the worst class</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Length (m): 5000</li><li>Good rock share (%): 50</li><li>Fair rock share (%): 35</li><li>Cost per m, good (US$): 2500</li><li>Cost per m, fair (US$): 4000</li><li>Cost per m, poor (US$): 8000</li><li>Advance good (m/month): 130</li><li>Advance fair (m/month): 80</li><li>Advance poor (m/month): 30</li></ul><h3>Results</h3><ul><li>Poor rock share: <b>15.0 %</b></li><li>Expected cost: <b>19.3 million US$</b></li><li>Expected time: <b>66.1 months</b></li><li>Cost if poor rock doubles: <b>22.9 million US$</b></li><li>Time if poor rock doubles: <b>83.9 months</b></li></ul><h3>Step by step</h3><ol><li>Poor share = 100 − 50 − 35 = 15 %.</li><li>Expected cost = 19.25 million US$, time = 66.11 months.</li><li>Doubling the poor share gives 22.91 million and 83.85 months.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Months against poor rock share</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>What if poor rock is 30 % instead of 15 %?</p></div>
</article>
