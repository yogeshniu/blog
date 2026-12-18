+++
title = "Penstock over a ridge: is the pressure still positive?"
description = "The pressure in a pipe depends on how its line sits against the hydraulic grade line, the level the water would rise to in a standpipe. Free design calculator with graphs."
url = "/learn/design/penstock-over-a-ridge-is-the-pressure-still-positive/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 159
weight = 160
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The pressure in a pipe depends on how its line sits against the <b>hydraulic grade line</b>, the level the water would rise to in a standpipe. That line falls steadily as the water loses head to friction. If the pipe rises above that line the pressure there is negative, a vacuum.</p><p>A steel pipe can collapse under vacuum and the water can boil. A pipe over a ridge needs a check, and often an air valve at the crest.</p>
<p class="hd-eq">Velocity V = Q / A, velocity head V² / 2g</p>
<p class="hd-eq">Grade line at distance L = reservoir − K_in V²/2g − f L V²/(2g D) − V²/2g</p>
<p class="hd-eq">Pressure head at the crest = grade line − pipe level</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Reservoir level (m): 1300</li><li>Pipe level at the crest (m): 1296</li><li>Distance from the intake to the crest (m): 600</li><li>Pipe diameter (m): 2</li><li>Flow (m³/s): 8</li><li>Friction factor f: 0.015</li><li>Entrance loss coefficient: 0.2</li><li>Lowest pressure allowed (m of water below atmosphere): 5</li></ul><h3>Results</h3><ul><li>Water speed: <b>2.55 m/s</b></li><li>Friction loss to the crest: <b>1.49 m</b></li><li>Pressure head at the crest: <b>2.12 m</b></li><li>Margin above the lowest allowed: <b>7.12 m</b></li></ul><h3>Step by step</h3><ol><li>V = 2.55 m/s, velocity head = 0.3305 m.</li><li>Grade line = 1300 − 0.0661 − 1.49 − 0.3305 = 1,298.1 m.</li><li>Pressure head = 2.12 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Pressure head at the crest against flow</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Increase the flow to 14 m³/s. Does the crest go into vacuum?</p></div>
</article>
