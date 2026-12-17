+++
title = "Riprap: stone size to resist flowing water"
description = "Loose heavy stones, riprap, protect river banks, the toe below a stilling basin and dam faces. Free design calculator with graphs."
url = "/learn/design/riprap-stone-size-to-resist-flowing-water/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 48
weight = 49
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Loose heavy stones, <b>riprap</b>, protect river banks, the toe below a stilling basin and dam faces. They work because each stone is too heavy for the water to drag away, and the gaps let water pressure escape.</p><p>Isbash’s formula shows that the stone size needed grows with the <b>square</b> of the speed. Stone <i>weight</i> grows with the sixth power, which is why a fast river can move house-sized boulders.</p>
<p class="hd-eq">d = V² / (2 g C² (S_s − 1))</p>
<p class="hd-eq">C = 0.86 for very turbulent flow, 1.20 for calm flow</p>
<p class="hd-eq">Stone mass = ρ_s π d³ / 6</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water speed near the stones (m/s): 4</li><li>Flow condition: Very turbulent, below a basin (0.86)</li><li>Relative density of the rock: 2.65</li></ul><h3>Results</h3><ul><li>Median stone diameter: <b>0.67 m</b></li><li>Mass of that stone: <b>414 kg</b></li><li>Layer thickness (about twice the diameter): <b>1.34 m</b></li></ul><h3>Step by step</h3><ol><li>d = 4² / (2 × 9.81 × 0.86² × (2.65 − 1)) = 0.6683 m.</li><li>Mass = 2.65 × 1000 × π × 0.6683³ / 6 = 414.1 kg.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Stone size against water speed</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the speed. By how much does the stone mass grow?</p></div>
</article>
