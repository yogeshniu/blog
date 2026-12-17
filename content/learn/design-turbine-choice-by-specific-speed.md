+++
title = "Turbine choice by specific speed"
description = "The specific speed is a single number that describes the shape of turbine a site needs, from its power, head and rotating speed. Free design calculator with graphs."
url = "/learn/design/turbine-choice-by-specific-speed/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 30
weight = 31
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The <b>specific speed</b> is a single number that describes the shape of turbine a site needs, from its power, head and rotating speed. Low values mean a Pelton wheel, middle values a Francis, high values a Kaplan. Each type also has a typical value that falls as the head rises; the European small hydro guidebook lists these from statistics of built plants.</p><p>If one jet is not enough for a Pelton, more jets raise the specific speed by the square root of their number.</p>
<p class="hd-eq">n_s = n √P / H^(5/4)   (n rpm, P kW, H m)</p>
<p class="hd-eq">Typical: Pelton (1 jet) 85.49 / H^0.243</p>
<p class="hd-eq">Francis 3763 / H^0.854,  Kaplan 2283 / H^0.486</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Turbine power (kW): 500</li><li>Net head (m): 120</li><li>Rotating speed (rpm; 750, 1000 and 1500 suit common generators): 1000</li></ul><h3>Results</h3><ul><li>Specific speed of your site: <b>56.3</b></li><li>Typical Pelton (one jet): <b>26.7</b></li><li>Typical Francis: <b>63.1</b></li><li>Typical Kaplan: <b>223</b></li><li>Pelton jets that would fit: <b>5</b></li><li>Suggested type: <b>Francis or multi-jet Pelton</b></li></ul><h3>Step by step</h3><ol><li>n_s = 1000 × √500 / 120^1.25 = 56.3.</li><li>Typical values at 120 m: Pelton 26.71, Francis 63.08, Kaplan 222.9.</li><li>Pick the type whose typical value is nearest, using more Pelton jets if needed.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Typical specific speed against head</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Lower the speed to 500 rpm. Which turbine suits now?</p></div>
</article>
