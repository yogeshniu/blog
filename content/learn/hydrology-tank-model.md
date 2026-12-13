+++
title = "Tank model"
description = "A catchment pictured as tanks with holes: rain fills the upper tank, side holes release quick and delayed flow, and a bottom hole feeds a lower tank that…"
url = "/learn/hydrology/tank-model/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
part = 4
weight = 5
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A catchment pictured as <b>tanks with holes</b>: rain fills the upper tank, side holes release quick and delayed flow, and a bottom hole feeds a lower tank that supplies baseflow. Sugawara’s idea, here with two tanks.</p>
<p class="hd-eq">Side outlet q = a × (storage − outlet height)</p>
<p class="hd-eq">Bottom outlet z = b × storage</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Daily rain (mm): 0,5,40,60,20,0,0,10,0,0,35,5,0,0,0,0,0,0,0,0</li>
<li>Upper side coefficient (1/day): 0.3</li>
<li>Height of upper side outlet (mm): 20</li>
<li>Infiltration coefficient (1/day): 0.2</li>
<li>Baseflow coefficient (1/day): 0.05</li>
<li>Catchment area (km²): 50</li>
</ul><h3>Results</h3><ul>
<li>Total rain: <b>175 mm</b></li>
<li>Total runoff: <b>116 mm</b></li>
<li>Still stored: <b>58.9 mm</b></li>
<li>Peak flow: <b>12.6 m³/s</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Watch the tanks fill and drain</li><li>Rain and runoff</li><li>River flow</li><li>Water held in the tanks</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the infiltration coefficient large. What happens to the flood peak and to the flow ten days later?</p></div>
</article>
