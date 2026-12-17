+++
title = "Seepage through an earth dam"
description = "No earth dam is completely watertight. Free design calculator with graphs."
url = "/learn/design/seepage-through-an-earth-dam/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 33
weight = 34
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>No earth dam is completely watertight. Water moves slowly through it, and the surface of the saturated part, the <b>phreatic line</b>, slopes down from the reservoir towards the downstream side.</p><p>The seepage itself is usually small. The danger is where it comes out: if the phreatic line breaks out on the downstream face, soil washes away. A toe drain or filter pulls the line down inside the dam.</p>
<p class="hd-eq">Dupuit: q = k (h₁² − h₂²) / (2 L)</p>
<p class="hd-eq">Phreatic line h(x) = √(h₁² − (h₁² − h₂²) x / L)</p>
<p class="hd-eq">k = permeability; q = flow per metre of dam</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Permeability k (m/s; silt 1e-7, silty sand 1e-6): 0.000001</li><li>Water depth upstream h₁ (m): 20</li><li>Water depth downstream h₂ (m): 2</li><li>Seepage length through the dam (m): 80</li><li>Length of the dam (m): 300</li></ul><h3>Results</h3><ul><li>Seepage per metre of dam: <b>0.214 m³/day</b></li><li>Seepage for the whole dam: <b>0.74 litres per second</b></li><li>Depth of saturation at mid-length: <b>14.2 m</b></li><li>Average hydraulic gradient: <b>0.23</b></li></ul><h3>Step by step</h3><ol><li>q = 0.000001 × (20² − 2²) / (2 × 80) = 2.48e-6 m³/s per metre.</li><li>For 300 m of dam: 0.7425 litres per second.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>The phreatic line inside the dam</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Change the soil from silty sand to silt. How does the seepage change?</p></div>
</article>
