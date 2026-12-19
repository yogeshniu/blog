+++
title = "Statically indeterminate beams"
description = "When a beam has more supports than equilibrium can handle, we add compatibility of deformation. See why indeterminate beams are stiffer and have smaller moments."
url = "/learn/structures/statically-indeterminate-beams/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 12
weight = 12
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='propped-udl';</script>
<div class="tcard"><p>Add a roller under the free end of a cantilever, or fix both ends of a beam, and equilibrium no longer finds the reactions: there are more unknowns than equations. The number of extra unknowns is the <b>degree of indeterminacy</b> (r − 3 for a plane structure, here r − 2 for vertical loads). These extra supports are called <b>redundants</b>.</p><p>To solve, we add one equation per redundant from the geometry: <b>compatibility of deformation</b>. For example, the roller at the end of a propped cantilever <i>forces the deflection there to be zero</i>.</p><ul>
<li><b>Advantages:</b> smaller maximum moments and smaller deflections, and spare strength if one support fails.</li>
<li><b>Disadvantages:</b> sensitive to support settlement and temperature, and the analysis needs the stiffness EI.</li>
<li>Moments in an indeterminate structure depend on the <b>relative stiffness</b> of its members, not only on the loads.</li>
</ul>
<p>Two ways to solve: the <b>force (flexibility) method</b> chooses the redundants as unknowns (lesson 13); the <b>displacement (stiffness) method</b> chooses joint movements as unknowns (lessons 14 to 16). Computers use the second.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Propped cantilever: fixed at A, roller at B, L = 6 m, uniform load w = 10 kN/m</li>
</ul>
<h3>Results</h3><ul>
<li>R<sub>B</sub> = 3wL/8 = <b>22.5 kN</b>; R<sub>A</sub> = 60 − 22.5 = <b>37.5 kN</b></li>
<li>Fixed-end moment M<sub>A</sub> = −wL²/8 = <b>−45 kN·m</b></li>
<li>Largest sagging moment 9wL²/128 = <b>25.3 kN·m</b> at 3.75 m from A, where V = 0</li>
<li>Compare a simply supported beam of the same span: M<sub>max</sub> = 45 kN·m. The propped cantilever has the same largest moment (at the wall) but it is hogging, and the sagging peak is only 25.3</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>Degree of indeterminacy in the first row of results</li>
<li>The fixed-end moment and both reactions</li>
<li>Zero deflection at the prop, and a smaller deflection than a simply supported beam</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Compare four versions of the same 6 m span with w = 10 kN/m: simply supported (M<sub>max</sub> = 45, δ = 8.4 mm), propped cantilever, fixed at both ends (M<sub>end</sub> = −30, M<sub>mid</sub> = 15, δ = 1.7 mm) and a cantilever. Which has the smallest deflection? Which has the smallest moment?</p></div>
</article>
