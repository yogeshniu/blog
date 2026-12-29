+++
title = "Water hammer"
description = "Closing a valve quickly stops a moving water column and sends a pressure wave up the pipe at speed a. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/water-hammer/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 11
weight = 12
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Closing a valve quickly stops a moving water column and sends a pressure wave up the pipe at speed <b>a</b>. If closure is faster than 2L/a the full Joukowsky rise occurs. The pipe here runs from a reservoir to a valve and is solved by the <b>method of characteristics</b>.</p>
<p class="hd-eq">a = √((K/ρ) / (1 + K D / (E e)))</p>
<p class="hd-eq">Joukowsky ΔH = a ΔV / g</p>
<p class="hd-eq">Critical closure time T_c = 2L/a</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="6ydsAIHWVNM" title="What is Water Hammer? - DFT Inc." >}}

<p class="flow-cap">What is Water Hammer? - DFT Inc., by DFT Inc. - Check &amp; Control Valve Manufacturer on YouTube (2:39)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Reservoir head above valve (m): 150</li>
<li>Pipe length (m): 600</li>
<li>Diameter (m): 2</li>
<li>Wall thickness (mm): 20</li>
<li>Pipe modulus E (GPa): 200</li>
<li>Friction factor: 0.015</li>
<li>Initial discharge (m³/s): 8</li>
<li>Valve closing time (s): 5</li>
<li>Time to simulate (s): 20</li>
</ul><h3>Results</h3><ul>
<li>Wave speed: <b>1,024 m/s</b></li>
<li>Critical time 2L/a: <b>1.17 s</b></li>
<li>Highest head at valve: <b>187 m</b></li>
<li>Lowest head at valve: <b>116 m</b></li>
<li>Joukowsky rise (instant closure): <b>266 m</b></li>
<li>Rise in this run: <b>38.4 m</b></li>
</ul>
<h3>Step by step</h3><ol><li>Wave speed a = √((K/ρ)/(1 + KD/Ee)) = 1,023.5 m/s (water K = 2.2 GPa).</li><li>Initial velocity V = 2.546 m/s.</li><li>Joukowsky rise ΔH = aV/g = 265.7 m.</li><li>Critical time 2L/a = 1.172 s. Your closing time is 5 s.</li><li>The method of characteristics then follows the two waves along the pipe, step by step.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Pressure wave moving along the pipe</li><li>Pressure head against time</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Press Play. Then close the valve ten times more slowly and play it again: where did the sharp wave go?</p></div>
</article>
