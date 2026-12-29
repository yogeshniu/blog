+++
title = "Baseflow separation (digital filters)"
description = "Split a daily river record into quickflow and baseflow with the Lyne–Hollick and Eckhardt filters, and find the baseflow index. Free calculator with graphs…"
url = "/learn/hydrology/baseflow-separation-digital-filters/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 14
weight = 15
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>After a flood the river does not fall straight back: part of the flow is <b>quickflow</b> that ran off the surface, and part is <b>baseflow</b>, water that seeped out of the ground slowly. Engineers split a daily record into the two with a filter. The <b>Lyne–Hollick</b> filter passes over the record three times (forward, back, forward); the <b>Eckhardt</b> filter uses one extra number, the largest baseflow share the catchment can have.</p>
<p class="hd-eq">Lyne–Hollick: q_t = α q_(t−1) + (1 + α)/2 (Q_t − Q_(t−1)),  baseflow = Q − q</p>
<p class="hd-eq">Eckhardt: b_t = [(1 − BFImax) α b_(t−1) + (1 − α) BFImax Q_t] / (1 − α BFImax)</p>
<p class="hd-eq">Baseflow index BFI = total baseflow / total flow</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="w7E0B7MVZXs" title="Chapter 9 Baseflow seperation" >}}

<p class="flow-cap">Chapter 9 Baseflow seperation, by Seema Shah-Fairbank on YouTube (6:11)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Daily flow (m³/s): 12, 12, 11, 11, 10, 10, 9, 40, 95, 120, 90, 60, 42, 31, 25, 21, 18, 16, 14, 13, 12, 11, 11, 10, 10, 9, 9, 8, 8, 8</li><li>Filter parameter α (0.9 to 0.98): 0.925</li><li>Eckhardt BFImax (0.25 to 0.8): 0.8</li></ul><h3>Results</h3><ul><li>Baseflow index: Lyne–Hollick: <b>0.37</b></li><li>Baseflow index: Eckhardt: <b>0.72</b></li><li>Quickflow volume (Lyne–Hollick): <b>41.0 million m³</b></li><li>Highest flow: <b>120 m³/s</b></li></ul><h3>Step by step</h3><ol><li>The biggest one-day rise is on day 9: the flow jumps from 40 to 95 m³/s, a rise of 55.</li><li>The quickflow answers that jump: about (1 + α)/2 × 55 = 52.94 m³/s on that first day, then it fades by the factor α = 0.925 each day.</li><li>Subtract the quickflow from the total flow to get the baseflow, then repeat backwards and forwards to smooth it.</li><li>Add up all the baseflow and divide by all the flow: that is the baseflow index.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flow split into baseflow and quickflow</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Raise α towards 0.98. Does the baseflow get smoother or noisier? Then raise BFImax and see which filter reacts.</p></div>
</article>
