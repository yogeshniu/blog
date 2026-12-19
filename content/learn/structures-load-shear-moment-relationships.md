+++
title = "Load, shear and moment rules"
description = "Two simple rules link load, shear and moment: the slope of shear is minus the load, and the slope of moment is the shear. Use them to draw diagrams fast."
url = "/learn/structures/load-shear-moment-relationships/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 3
weight = 3
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='simple-udl';</script>
<div class="tcard"><p>You do not have to cut the beam at every point. Three quantities are tied together by calculus:</p><p class="hd-eq">dV/dx = − w      dM/dx = V      so      d²M/dx² = − w</p>
<p>In words: <b>the slope of the shear diagram equals minus the load</b>, and <b>the slope of the moment diagram equals the shear</b>. From these:</p><ul>
<li>A uniform load w makes V a sloping straight line and M a <b>parabola</b>.</li>
<li>No load means V is flat and M is a straight line.</li>
<li>The moment is largest (or smallest) where <b>V = 0</b>, because the slope of M is zero there.</li>
<li>The change in M between two points = the <b>area under the V diagram</b> between them.</li>
<li>A point load makes V jump; an applied moment makes M jump.</li>
</ul>
<p>For a simply supported beam of length L with uniform load w:</p><p class="hd-eq">R = wL/2,   V(x) = wL/2 − w x,   M(x) = w x (L − x)/2,   M<sub>max</sub> = wL²/8 at x = L/2</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>L = 6 m, simply supported, uniform load w = 10 kN/m over the whole span</li>
</ul>
<h3>Results</h3><ul>
<li>Reactions: <b>30 kN</b> each</li>
<li>V(x) = 30 − 10x: +30 kN at A, 0 at x = 3 m, −30 kN at B</li>
<li>M(x) = 5x (6 − x), so <b>M<sub>max</sub> = 45 kN·m at x = 3 m</b> (= wL²/8 = 10 × 36 / 8 ✓)</li>
<li>Check with areas: the triangle under V from 0 to 3 m is ½ × 30 × 3 = 45 kN·m ✓</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>A straight sloping shear line and a smooth parabolic moment curve</li>
<li>The point where the shear is zero, marked with the moment there</li>
<li>The maximum deflection 5wL⁴ / (384 EI), explained in lesson 8</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Change the load to a triangular one (use the example “Simply supported, triangular load”). The shear is now a parabola and the moment a cubic curve. Check that the maximum moment is 0.0642 wL² and that it sits where V = 0, at 0.577 L from the small end.</p></div>
</article>
