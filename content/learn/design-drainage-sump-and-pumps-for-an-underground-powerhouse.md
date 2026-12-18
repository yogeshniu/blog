+++
title = "Drainage sump and pumps for an underground powerhouse"
description = "An underground powerhouse always has water seeping in through the rock and leaking from seals. Free design calculator with graphs."
url = "/learn/design/drainage-sump-and-pumps-for-an-underground-powerhouse/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 147
weight = 148
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>An underground powerhouse always has water seeping in through the rock and leaking from seals. A <b>sump</b> collects it and pumps lift it out. The sump must be big enough that a pump does not start and stop too often, and the pump must be bigger than the inflow.</p><p>A pump cycles: it rests while the sump fills, then runs while it empties.</p>
<p class="hd-eq">Fill time = V / Q_in</p>
<p class="hd-eq">Empty time = V / (Q_pump − Q_in)</p>
<p class="hd-eq">Starts per hour = 3600 / (fill + empty)</p>
<p class="hd-eq">Pump power = ρ g Q H / η</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water coming in (L/s): 35</li><li>Sump volume between start and stop levels (m³): 50</li><li>One pump (L/s): 60</li><li>Height to lift (m): 28</li><li>Friction loss in the pipe (m): 4</li><li>Pump efficiency (%): 65</li></ul><h3>Results</h3><ul><li>Time to fill: <b>23.8 min</b></li><li>Time to empty: <b>33.3 min</b></li><li>Pump starts per hour: <b>1.05 1/h</b></li><li>Share of time pumping: <b>58.3 %</b></li><li>Pump power: <b>29.0 kW</b></li></ul><h3>Step by step</h3><ol><li>Fill = 50 × 1000 / 35 = 1,428.6 s.</li><li>Empty = 50 × 1000 / (60 − 35) = 2,000 s.</li><li>Starts per hour = 3600 / 3,428.6 = 1.05.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Starts per hour against sump volume</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Halve the sump volume. What happens to the number of pump starts per hour?</p></div>
</article>
