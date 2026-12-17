+++
title = "Slope stability: the infinite slope"
description = "Many Himalayan landslides are a thin layer of soil sliding over rock, parallel to the surface. Free design calculator with graphs."
url = "/learn/design/slope-stability-the-infinite-slope/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 32
weight = 33
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Many Himalayan landslides are a thin layer of soil sliding over rock, parallel to the surface. For that shape a simple formula compares the <b>strength</b> holding the layer with the <b>weight</b> pulling it down.</p><p>Monsoon rain fills the soil with water, the water pressure carries part of the weight, the friction drops, and a slope that stood all winter fails in July. Drainage is often the best cure.</p>
<p class="hd-eq">FS = [c + (γ z cos²β − u) tan φ] / (γ z sin β cos β)</p>
<p class="hd-eq">Water pressure u = m γ_w z cos²β  (m = share of the soil depth that is saturated)</p>
<p class="hd-eq">FS below 1 means failure; designers want about 1.3 to 1.5</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Slope angle β (degrees): 32</li><li>Depth of the soil layer (m): 2</li><li>Cohesion c (kPa): 5</li><li>Friction angle φ (degrees): 32</li><li>Soil unit weight γ (kN/m³): 19</li><li>Saturated share of the layer (0 dry, 1 full): 0.5</li></ul><h3>Results</h3><ul><li>Safety factor now: <b>1.03</b></li><li>Safety factor if dry: <b>1.29</b></li><li>Safety factor if fully saturated: <b>0.78</b></li><li>Water pressure on the slip surface: <b>7.06 kPa</b></li></ul><h3>Step by step</h3><ol><li>Water pressure u = 7.06 kPa.</li><li>Strength = c + (γ z cos²β − u) tan φ = 17.67 kPa.</li><li>Pull = γ z sin β cos β = 17.08 kPa.</li><li>FS = 17.67 / 17.08 = 1.03.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Wet slopes are much weaker</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Drain the slope (m = 0). How much safety do you gain?</p></div>
</article>
