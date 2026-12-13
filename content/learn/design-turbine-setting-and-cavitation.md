+++
title = "Turbine setting and cavitation"
description = "Water pressure at the turbine outlet can drop so low that the water boils in the cold, forming bubbles that collapse on the metal and pit it:… Free design calculator with graphs."
url = "/learn/design/turbine-setting-and-cavitation/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 8
weight = 9
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water pressure at the turbine outlet can drop so low that the water boils in the cold, forming bubbles that collapse on the metal and pit it: <b>cavitation</b>. The lower the air pressure (high altitude) and the higher the turbine sits above the tailwater, the greater the risk. The design limit is the <b>Thoma number</b> σ.</p>
<p class="hd-eq">σ plant = (H_a − H_v − H_s) / H</p>
<p class="hd-eq">Highest safe setting H_s = H_a − H_v − σ_c H</p>
<p class="hd-eq">H_a = air pressure head (falls with altitude), H_v = vapour pressure head (rises with temperature)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Altitude of the powerhouse (m above sea level): 600</li><li>Water temperature (°C): 15</li><li>Net head on the turbine (m): 120</li><li>Critical Thoma number σ_c (from the turbine supplier): 0.1</li><li>Height of the turbine above the tailwater (m; negative if below): -4</li></ul><h3>Results</h3><ul><li>Air pressure head: <b>9.61 m</b></li><li>Vapour pressure head: <b>0.17 m</b></li><li>Highest safe setting above tailwater: <b>-2.56 m</b></li><li>Thoma number of your setting: <b>0.11</b></li><li>Margin over the critical value: <b>0.01</b></li></ul><h3>Step by step</h3><ol><li>Air pressure head at 600 m: 9.61 m of water.</li><li>Vapour pressure head at 15 °C: 0.1738 m.</li><li>H_s max = 9.61 − 0.1738 − 0.1 × 120 = -2.56 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Highest safe setting against altitude</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Move the powerhouse to 3,000 m altitude. How far must the turbine sink?</p></div>
</article>
