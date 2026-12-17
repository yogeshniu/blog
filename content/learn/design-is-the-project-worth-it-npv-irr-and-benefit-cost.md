+++
title = "Is the project worth it? NPV, IRR and benefit-cost"
description = "A hydropower plant costs a great deal today and earns for decades. Free design calculator with graphs."
url = "/learn/design/is-the-project-worth-it-npv-irr-and-benefit-cost/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 56
weight = 57
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A hydropower plant costs a great deal today and earns for decades. Money later is worth less than money now, so each future year is <b>discounted</b>. The sum of discounted earnings minus the cost is the <b>net present value</b>: above zero, the project is worth doing at that rate.</p><p>The <b>internal rate of return</b> is the discount rate at which the value is exactly zero. Compare it with what the money costs to borrow.</p>
<p class="hd-eq">NPV = Σ (yearly net benefit) / (1 + r)^t − capital cost</p>
<p class="hd-eq">IRR: the r that gives NPV = 0</p>
<p class="hd-eq">Benefit-cost ratio = present value of benefits / present value of costs</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Capital cost (million US$): 90</li><li>Energy sold a year (GWh): 250</li><li>Tariff (US$ per kWh): 0.065</li><li>Operation and maintenance (% of capital a year): 1.5</li><li>Years of operation: 30</li><li>Discount rate: 0.1</li></ul><h3>Results</h3><ul><li>Revenue a year: <b>16.3 million US$</b></li><li>Net benefit a year: <b>14.9 million US$</b></li><li>Net present value: <b>50.5 million US$</b></li><li>Internal rate of return: <b>16.38 %</b></li><li>Benefit-cost ratio: <b>1.49</b></li><li>Simple payback: <b>6.0 years</b></li></ul><h3>Step by step</h3><ol><li>Revenue = 250 GWh × 0.065 = 16.25 million US$ a year.</li><li>Net = 16.25 − 1.35 = 14.9.</li><li>Present value factor for 30 years at 0.1 = 9.43.</li><li>NPV = 14.9 × 9.43 − 90 = 50.46 million US$.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Net present value against discount rate</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Lower the energy by 20 % for a dry decade. Is it still worth it?</p></div>
</article>
