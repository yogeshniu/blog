+++
title = "Reinforcing an opening in a penstock"
description = "Cutting a manhole or branch into a pipe removes steel that was carrying hoop tension. Free design calculator with graphs."
url = "/learn/design/reinforcing-an-opening-in-a-penstock/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 127
weight = 128
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Cutting a manhole or branch into a pipe removes steel that was carrying hoop tension. That steel must be put back beside the hole, as a thicker collar or plate.</p><p>The simple <b>area replacement</b> rule: add at least as much cross-section as was taken away.</p>
<p class="hd-eq">Required area A = d × t_required</p>
<p class="hd-eq">Spare wall thickness also counts: (t − t_required) × d</p>
<p class="hd-eq">Collar width about half the hole diameter each side</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Opening diameter (mm): 600</li><li>Thickness required by pressure (mm): 14</li><li>Actual wall thickness (mm): 16</li><li>Collar plate thickness (mm): 16</li></ul><h3>Results</h3><ul><li>Area removed: <b>84.0 cm²</b></li><li>Spare in the shell: <b>12.0 cm²</b></li><li>Collar area needed: <b>72.0 cm²</b></li><li>Collar width each side of the hole: <b>225 mm</b></li></ul><h3>Step by step</h3><ol><li>Removed = 600 × 14 = 8,400 mm².</li><li>Spare = (16 − 14) × 600 = 1,200 mm².</li><li>Collar width = 7,200 / 16 / 2.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Collar width against shell thickness</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the shell 20 mm thick. Is a collar still needed?</p></div>
</article>
