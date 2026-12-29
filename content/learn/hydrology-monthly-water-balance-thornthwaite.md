+++
title = "Monthly water balance (Thornthwaite)"
description = "Month by month, rain either evaporates, refills the soil or runs off. Free online calculator with graphs and a worked example."
url = "/learn/hydrology/monthly-water-balance-thornthwaite/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
part = 3
weight = 4
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Month by month, rain either evaporates, refills the soil or runs off. <b>Potential</b> evapotranspiration comes from temperature and day length; <b>actual</b> evapotranspiration is limited when the soil dries.</p>
<p class="hd-eq">PET = 16 (L/12)(N/30)(10 T / I)^a  (mm)</p>
<p class="hd-eq">I = Σ (T/5)^1.514</p>
<p class="hd-eq">Surplus appears only when the soil store is full</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="9pu7iNMxpb8" title="Potential evapotranspiration using Thornthwaite's method" >}}

<p class="flow-cap">Potential evapotranspiration using Thornthwaite&#x27;s method, by The Study Sphere on YouTube (5:53)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Monthly rain, Jan–Dec (mm): 15, 20, 35, 60, 120, 260, 380, 340, 200, 60, 10, 12</li>
<li>Monthly mean temperature (°C): 10, 13, 17, 21, 23, 24, 24, 24, 23, 20, 15, 11</li>
<li>Latitude (°): 27.7</li>
<li>Soil water capacity (mm): 150</li>
</ul><h3>Results</h3><ul>
<li>Rain a year: <b>1,512 mm</b></li>
<li>Potential evapotranspiration: <b>923 mm</b></li>
<li>Actual evapotranspiration: <b>890 mm</b></li>
<li>Water surplus (runoff): <b>622 mm</b></li>
<li>Soil deficit: <b>33.2 mm</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Rain and evapotranspiration</li><li>Soil store and surplus</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Halve the soil capacity. Which months now run short of water?</p></div>
</article>
