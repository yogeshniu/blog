+++
title = "Choosing the allowable steel stress"
description = "Steel has two numbers on its certificate: the yield stress, where it starts to stretch for good, and the tensile strength, where it breaks. Free design calculator with graphs."
url = "/learn/design/choosing-the-allowable-steel-stress/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 122
weight = 123
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Steel has two numbers on its certificate: the <b>yield</b> stress, where it starts to stretch for good, and the <b>tensile</b> strength, where it breaks. The design stress sits well below both.</p><p>Codes set the divisors, and allow a higher stress for rare events than for daily service. Use the factors of the code your project follows.</p>
<p class="hd-eq">Basic stress S = smaller of yield / f_y and tensile / f_u</p>
<p class="hd-eq">Condition stress = S × factor for that load case</p>
<p class="hd-eq">Then multiply by the weld joint efficiency</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Yield strength (MPa): 355</li><li>Tensile strength (MPa): 490</li><li>Divisor on yield: 1.5</li><li>Divisor on tensile: 2.4</li><li>Load case: Normal operation (×1.0)</li><li>Weld joint efficiency: 0.9</li></ul><h3>Results</h3><ul><li>From yield: <b>237 MPa</b></li><li>From tensile: <b>204 MPa</b></li><li>Basic allowable stress: <b>204 MPa</b></li><li>Design stress for this case: <b>184 MPa</b></li></ul><h3>Step by step</h3><ol><li>Yield: 355/1.5 = 236.7; tensile: 490/2.4 = 204.2.</li><li>S = 204.2 MPa.</li><li>Design = S × 1 × 0.9 = 183.8 MPa.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Design stress against yield strength</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>A stronger steel raises the tensile strength. Does the design stress always rise?</p></div>
</article>
