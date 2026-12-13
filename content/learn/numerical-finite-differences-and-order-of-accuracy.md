+++
title = "Finite differences and order of accuracy"
description = "A computer cannot take a limit, so derivatives are replaced by differences between neighbouring values. Free online calculator with graphs and a worked example."
url = "/learn/numerical/finite-differences-and-order-of-accuracy/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/numlearn"]
subject = "numerical"
lesson = true
practice = true
part = 0
weight = 1
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A computer cannot take a limit, so derivatives are replaced by <b>differences</b> between neighbouring values. The error shrinks with the step h: halve h and a first-order formula halves its error, a second-order one quarters it.</p>
<p class="hd-eq">Forward: [f(x+h) − f(x)] / h  (first order)</p>
<p class="hd-eq">Central: [f(x+h) − f(x−h)] / 2h  (second order)</p>
<p class="hd-eq">Second derivative: [f(x+h) − 2f(x) + f(x−h)] / h²</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Point x (radians); f(x) = sin x: 1</li>
<li>Step h: 0.4</li>
</ul><h3>Results</h3><ul>
<li>Exact slope: <b>0.54</b></li>
<li>Forward difference: <b>0.36</b></li>
<li>Central difference: <b>0.53</b></li>
<li>Second derivative: <b>-0.83</b></li>
<li>Its exact value: <b>-0.84</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Error as the step is halved</li></ul></div>
</article>
