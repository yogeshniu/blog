+++
title = "Cantilever beams"
description = "A cantilever is fixed at one end and free at the other. Find the fixed-end reaction and moment, draw the diagrams, and see why the moment is largest at the support."
url = "/learn/structures/cantilever-beams/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 4
weight = 4
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='cantilever-udl';</script>
<div class="tcard"><p>A <b>cantilever</b> is held only at one end by a fixed support: a balcony slab, a bracket or a flag pole. The fixed end supplies a vertical force <i>and</i> a moment, which together balance every load. No other reaction is needed, so a cantilever is statically determinate: the diagrams can be drawn by working from the <b>free end</b> inwards, without finding the reactions first.</p><p class="hd-eq">Tip load P:   V = P,   M(x) = − P (L − x),   M<sub>support</sub> = − P L,   δ<sub>tip</sub> = P L³ / (3 E I)</p>
<p class="hd-eq">Uniform load w:   V(x) = w (L − x),   M(x) = − w (L − x)² / 2,   M<sub>support</sub> = − w L² / 2,   δ<sub>tip</sub> = w L⁴ / (8 E I)</p>
<p>The moment is <b>negative (hogging)</b>: the top of a cantilever is in tension, which is why the main reinforcement of a balcony goes in the top of the slab.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Cantilever length L = 3 m, fixed at x = 0</li>
<li>Uniform load w = 8 kN/m, EI = 20 000 kN·m²</li>
</ul>
<h3>Results</h3><ul>
<li>Reaction at the wall: <b>8 × 3 = 24 kN</b> upward</li>
<li>Moment at the wall: <b>−8 × 3² / 2 = −36 kN·m</b> (top in tension)</li>
<li>Shear: 24 kN at the wall, falling to 0 at the tip</li>
<li>Tip deflection: 8 × 3⁴ / (8 × 20 000) = <b>0.00405 m = 4.05 mm</b> downward</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>Fixed-end symbol and the moment reaction in the reactions table</li>
<li>Moment diagram on the tension side: it is drawn on the top, as a cantilever should</li>
<li>Deflection diagram growing towards the free end</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Use the example “Cantilever, load at the tip”. Double the length and see the tip moment double but the tip deflection grow eight times (L³). Then use “Cantilever fixed at the right end” to see the same shapes mirrored.</p></div>
</article>
