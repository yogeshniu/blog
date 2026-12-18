+++
title = "Water starting time and governor stability"
description = "When the gate opens, the water in the tunnel and penstock must be speeded up, and that takes time. Free design calculator with graphs."
url = "/learn/design/water-starting-time-and-governor-stability/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 144
weight = 145
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>When the gate opens, the water in the tunnel and penstock must be <b>speeded up</b>, and that takes time. The <b>water starting time</b> T_w is the time a head H would take to accelerate the water to its normal speed. A long waterway has a large T_w.</p><p>The turbine governor must work against this delay, and against the <b>mechanical starting time</b> T_m of the spinning machine. A governor is hard to keep stable if T_w is large compared with T_m. A surge tank cuts the water column that matters.</p>
<p class="hd-eq">T_w = Σ (L V) / (g H)</p>
<p class="hd-eq">With a surge tank only the penstock below it counts</p>
<p class="hd-eq">Rule of thumb: T_w below about 3 s, and T_m at least 3 × T_w</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 30</li><li>Net head (m): 250</li><li>Tunnel length (m): 3000</li><li>Tunnel area (m²): 15.9</li><li>Penstock length (m): 800</li><li>Penstock area (m²): 8</li><li>Surge tank between them (1 = yes, 0 = no): 1</li><li>Mechanical starting time T_m (s): 7</li></ul><h3>Results</h3><ul><li>Speed in the tunnel: <b>1.89 m/s</b></li><li>Speed in the penstock: <b>3.75 m/s</b></li><li>Water starting time T_w: <b>1.22 s</b></li><li>Ratio T_m / T_w: <b>5.72 </b></li></ul><h3>Step by step</h3><ol><li>V₁ = 30 / 15.9 = 1.89 m/s; V₂ = 3.75 m/s.</li><li>T_w = 3,000 / (9.81 × 250) = 1.22 s.</li><li>T_m / T_w = 5.72.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Water starting time against tunnel length</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Remove the surge tank (0). What happens to T_w and to the governor?</p></div>
</article>
