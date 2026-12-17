+++
title = "Reservoir size by the sequent peak method"
description = "A river gives too much in the monsoon and too little in spring. Free design calculator with graphs."
url = "/learn/design/reservoir-size-by-the-sequent-peak-method/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 42
weight = 43
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A river gives too much in the monsoon and too little in spring. A <b>reservoir</b> saves the surplus for the dry months. How big must it be to deliver a steady demand every month?</p><p>Keep a running account of the shortage: add the demand, subtract the inflow, and never let the account fall below zero. The largest shortage reached is the storage needed. The year is run twice so that a dry season crossing into the next year is not missed.</p>
<p class="hd-eq">K_t = max(0, K_(t−1) + demand − inflow)</p>
<p class="hd-eq">Storage needed = largest K_t</p>
<p class="hd-eq">Demand cannot exceed the average inflow</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>12 monthly inflows, January first (million m³): 40, 32, 28, 30, 45, 160, 420, 500, 380, 170, 85, 55</li><li>Steady demand (% of the mean monthly inflow): 60</li></ul><h3>Results</h3><ul><li>Mean monthly inflow: <b>162 million m³</b></li><li>Monthly demand: <b>97.3 million m³</b></li><li>Storage needed: <b>366 million m³</b></li><li>Storage as a share of the yearly inflow: <b>18.8 %</b></li></ul><h3>Step by step</h3><ol><li>Mean inflow = 162.1, so demand = 60 % of it = 97.25 million m³ a month.</li><li>Month by month: K = larger of 0 and (last K + 97.25 − inflow).</li><li>Run January to December twice and take the largest K.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Storage needed against demand</li><li>Running shortage over two years</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Ask for 90 % of the mean instead of 60 %. Why does the reservoir grow so fast?</p></div>
</article>
