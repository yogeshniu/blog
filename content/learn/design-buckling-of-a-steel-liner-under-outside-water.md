+++
title = "Buckling of a steel liner under outside water"
description = "A steel liner is strong when pushed from inside and surprisingly weak when pushed from outside. Free design calculator with graphs."
url = "/learn/design/buckling-of-a-steel-liner-under-outside-water/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 61
weight = 62
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A steel liner is strong when pushed from inside and surprisingly weak when pushed from outside. When a tunnel is <b>emptied</b> for inspection, groundwater trapped behind the liner can crumple it inwards like a drinks can.</p><p>Remedies are a thicker shell, stiffener rings or anchors, and drains that lower the water pressure. The formula below is for a free tube, which is cautious: concrete around the liner raises the real buckling pressure, as Amstutz and others showed.</p>
<p class="hd-eq">Free tube: p_cr = 2E (t/D)³ / (1 − ν²)</p>
<p class="hd-eq">Allowable = p_cr / safety factor (at least 1.5)</p>
<p class="hd-eq">Outside pressure = ρ g h of the water table above the tunnel</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Liner diameter (m): 2.5</li><li>Thickness (mm): 22</li><li>Groundwater head above the tunnel (m): 80</li><li>Safety factor: 1.5</li></ul><h3>Results</h3><ul><li>Outside water pressure: <b>0.78 MPa</b></li><li>Buckling pressure of a free tube: <b>0.30 MPa</b></li><li>Safety factor: <b>0.38</b></li><li>Thickness needed without stiffeners: <b>34.7 mm</b></li></ul><h3>Step by step</h3><ol><li>Outside pressure = 9810 × 80 = 0.7848 MPa.</li><li>p_cr = 2 × 200000 × (0.022/2.5)³ / 0.91 = 0.2995 MPa.</li><li>Compare p_cr with 1.5 times the outside pressure.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Buckling strength grows with the cube of thickness</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the shell half as thick. By what factor does the buckling pressure fall?</p></div>
</article>
