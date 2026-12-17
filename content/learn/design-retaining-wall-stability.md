+++
title = "Retaining wall stability"
description = "Cut a bench in a hillside for a canal or a powerhouse and the soil behind wants to slide into it. Free design calculator with graphs."
url = "/learn/design/retaining-wall-stability/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 31
weight = 32
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Cut a bench in a hillside for a canal or a powerhouse and the soil behind wants to slide into it. A <b>gravity retaining wall</b> holds it back by its own weight. The soil pushes sideways; the wall must not slide, must not tip over its toe, and must not press too hard on the ground.</p><p>Water behind a wall adds a large extra push. Weep holes and a drainage layer are cheap and essential.</p>
<p class="hd-eq">Active earth pressure coefficient K_a = tan²(45° − φ/2)</p>
<p class="hd-eq">Push P = ½ K_a γ H², acting at H/3</p>
<p class="hd-eq">Sliding safety μW/P ≥ 1.5; overturning safety ≥ 2</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Wall height (m): 3</li><li>Top width (m): 0.5</li><li>Base width (m): 1.8</li><li>Soil unit weight (kN/m³): 18</li><li>Soil friction angle φ (degrees): 32</li><li>Wall unit weight (kN/m³, stone masonry about 22): 22</li><li>Friction under the base μ: 0.55</li></ul><h3>Results</h3><ul><li>Earth push: <b>24.9 kN per m</b></li><li>Weight of the wall: <b>75.9 kN per m</b></li><li>Sliding safety factor: <b>1.68</b></li><li>Overturning safety factor: <b>3.55</b></li><li>Highest ground pressure: <b>51.2 kPa</b></li></ul><h3>Step by step</h3><ol><li>K_a = tan²(45 − 32/2) = 0.3073.</li><li>P = ½ × 0.3073 × 18 × 3² = 24.89 kN per metre.</li><li>W = 22 × 3 × (0.5 + 1.8)/2 = 75.9 kN, sliding safety μW/P = 1.68.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Safety against base width</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Use a weaker soil, φ = 25°. What base width makes the wall safe again?</p></div>
</article>
