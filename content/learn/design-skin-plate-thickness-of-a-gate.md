+++
title = "Skin plate thickness of a gate"
description = "The skin plate is the steel face of a gate that touches the water. Free design calculator with graphs."
url = "/learn/design/skin-plate-thickness-of-a-gate/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 139
weight = 140
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The <b>skin plate</b> is the steel face of a gate that touches the water. It spans between stiffeners in small rectangular panels, each bending like a little floor slab.</p><p>Halving the stiffener spacing lets the plate be half as thick, at the price of more welding.</p>
<p class="hd-eq">Panel stress σ = k p a² / t², so t = a √(k p / σ)</p>
<p class="hd-eq">a = shorter side of the panel, k ≈ 0.5 for edges held</p>
<p class="hd-eq">Add a corrosion allowance</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water head at the panel (m): 8</li><li>Shorter panel side (mm): 500</li><li>Panel coefficient k: 0.5</li><li>Allowable stress (MPa): 120</li><li>Corrosion allowance (mm): 1.5</li></ul><h3>Results</h3><ul><li>Water pressure: <b>78.5 kPa</b></li><li>Thickness for stress: <b>9.04 mm</b></li><li>Thickness to use: <b>11.0 mm</b></li></ul><h3>Step by step</h3><ol><li>p = 78.48 kPa.</li><li>t = 500 × √(0.5 × 0.0785 / 120) = 9.04 mm.</li><li>Add 1.5 mm and round up.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Thickness against panel size</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>What spacing lets a 10 mm plate work?</p></div>
</article>
