+++
title = "Flood risk over a project’s life"
description = "A “100-year flood” does not come once in a hundred years. Free design calculator with graphs."
url = "/learn/design/flood-risk-over-a-projects-life/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 9
weight = 10
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A “100-year flood” does not come once in a hundred years. It has a 1 in 100 chance <b>every year</b>. Over the life of a dam or a cofferdam the chances add up. Designers pick a return period so that the risk over the working life is acceptable.</p>
<p class="hd-eq">Chance of at least one flood in n years = 1 − (1 − 1/T)^n</p>
<p class="hd-eq">Return period needed for a risk r over n years: T = 1 / (1 − (1 − r)^(1/n))</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Return period of the design flood T (years): 100</li><li>Length of the working period (years): 30</li><li>Risk you can accept over that period (%): 5</li></ul><h3>Results</h3><ul><li>Chance of at least one such flood: <b>26.0 %</b></li><li>Chance of none: <b>74.0 %</b></li><li>Expected number of such floods: <b>0.30</b></li><li>Return period needed for your risk: <b>585 years</b></li></ul><h3>Step by step</h3><ol><li>Chance of no flood in one year = 1 − 1/100 = 0.99.</li><li>Chance of none in 30 years = 0.7397.</li><li>So the chance of at least one = 26.03 %.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Risk grows with time</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>A cofferdam used for 3 years is built for a 25-year flood. How risky is that?</p></div>
</article>
