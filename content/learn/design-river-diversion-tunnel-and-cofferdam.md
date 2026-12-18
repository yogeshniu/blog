+++
title = "River diversion tunnel and cofferdam"
description = "To build a dam in the river bed, the river must be sent around. Free design calculator with graphs."
url = "/learn/design/river-diversion-tunnel-and-cofferdam/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 153
weight = 154
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>To build a dam in the river bed, the river must be sent around. A <b>diversion tunnel</b> carries it past the site, and a <b>cofferdam</b> holds back the water so the dam foundation stays dry. The cofferdam must be high enough for the flood you choose to design for, often the 10-year or 20-year flood.</p><p>For a short, full tunnel the water behaves like flow in a pipe: the head is spent on the entrance, the friction and the exit speed.</p>
<p class="hd-eq">V = (Q / N) / A</p>
<p class="hd-eq">Head above the outlet axis H = (1 + K_e + f L / D) V² / 2g</p>
<p class="hd-eq">Cofferdam crest = outlet invert + D/2 + H + freeboard</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Diversion flood (m³/s): 450</li><li>Tunnel diameter (m): 7</li><li>Tunnel length (m): 450</li><li>Friction factor f: 0.02</li><li>Entrance loss coefficient: 0.5</li><li>Number of tunnels: 1</li><li>Outlet invert level (m): 1000</li><li>Freeboard on the cofferdam (m): 2</li></ul><h3>Results</h3><ul><li>Speed in the tunnel: <b>11.7 m/s</b></li><li>Head needed above the outlet axis: <b>19.4 m</b></li><li>Upstream flood level: <b>1,023 m</b></li><li>Cofferdam crest level: <b>1,025 m</b></li><li>Cofferdam height above the outlet invert: <b>24.9 m</b></li></ul><h3>Step by step</h3><ol><li>A = π × 7² / 4 = 38.48 m², V = 11.69 m/s.</li><li>H = (1 + 0.5 + 0.02 × 450 / 7) × 6.97 = 19.41 m.</li><li>Crest = 1000 + 3.5 + 19.41 + 2 = 1,024.9 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Head needed against diversion flood</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Use a tunnel 1 m wider. How much lower can the cofferdam be?</p></div>
</article>
