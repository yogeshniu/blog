+++
title = "Penstock diameter for small hydro"
description = "A thin penstock is cheap but steals head through friction; a fat one costs more. Free design calculator with graphs."
url = "/learn/design/penstock-diameter-for-small-hydro/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 28
weight = 29
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A thin penstock is cheap but steals head through friction; a fat one costs more. For small and micro hydro, designers usually aim for a friction loss of <b>5 to 10 per cent of the gross head</b>. If the loss is above 10 %, choose a larger pipe; below 5 %, a smaller one may save money.</p><p>Head lost is power lost for the whole life of the plant.</p>
<p class="hd-eq">h_f = 10.29 n² Q² L / D^(16/3)</p>
<p class="hd-eq">D = (10.29 n² Q² L / h_f)^(3/16)</p>
<p class="hd-eq">n ≈ 0.012 for welded steel, 0.009 for HDPE</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 0.45</li><li>Penstock length (m): 250</li><li>Gross head (m): 60</li><li>Loss you accept (% of gross head): 7</li><li>Manning n: 0.012</li></ul><h3>Results</h3><ul><li>Diameter needed: <b>0.47 m</b></li><li>Water speed: <b>2.59 m/s</b></li><li>Head lost: <b>4.20 m</b></li><li>Net head: <b>55.8 m</b></li><li>Power lost in the pipe: <b>13.0 kW</b></li></ul><h3>Step by step</h3><ol><li>Loss allowed h_f = 7 % of 60 = 4.2 m.</li><li>10.29 n² Q² L = 0.075.</li><li>D = (0.075 / 4.2)^(3/16) = 0.4701 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Loss falls steeply as the pipe grows</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Choose HDPE (n = 0.009). How much smaller can the pipe be?</p></div>
</article>
