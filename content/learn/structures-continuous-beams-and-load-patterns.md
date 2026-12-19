+++
title = "Continuous beams and load patterns"
description = "A continuous beam shares its load between spans. Learn why live load must be placed in patterns on alternate spans to find the worst moments."
url = "/learn/structures/continuous-beams-and-load-patterns/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 14
weight = 14
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='continuous-pattern';</script>
<div class="tcard"><p>A beam that rests on three or more supports is a <b>continuous beam</b>. Compared with separate simple spans it has smaller midspan moments (the supports take hogging moments), a smaller deflection and fewer expansion joints. Its drawback is that <b>the load on one span affects every other span</b>.</p><p>For a floor or bridge, the <b>dead load</b> is always there, but the <b>live load</b> (people, traffic) can be anywhere. Codes ask us to find the worst case:</p><ul>
<li><b>Largest sagging moment in a span:</b> load that span and then every second span.</li>
<li><b>Largest hogging moment at a support:</b> load the two spans next to it and then every second span after.</li>
</ul>
<p>Each pattern needs its own analysis; the design uses the <b>envelope</b> of all of them. For equal spans with a uniform load w on all spans: M<sub>support</sub> = −0.1 wL² (interior supports of a three-span beam), M<sub>outer midspan</sub> = 0.08 wL², M<sub>middle midspan</sub> = 0.025 wL².</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Three equal spans of 5 m, EI constant, simple supports at the four points</li>
<li>Case 1: w = 10 kN/m on all three spans. Case 2: w = 20 kN/m on spans 1 and 3 only</li>
</ul>
<h3>Results</h3><ul>
<li>Case 1: supports <b>M<sub>B</sub> = M<sub>C</sub> = −25 kN·m</b>; outer-span midspan about <b>20 kN·m</b> (at 2.0 m from A); middle span <b>6.25 kN·m</b>; reactions 20, 55, 55, 20 kN</li>
<li>Case 2 (this page): M<sub>B</sub> = M<sub>C</sub> = <b>−25 kN·m</b> again, but the outer-span sagging moment is <b>50.6 kN·m at 2.25 m from A</b>, and the middle span now <i>hogs</i> (its moment is −25 at both ends and stays negative)</li>
<li>Reactions: <b>45, 55, 55, 45 kN</b></li>
<li>The load is twice as large on the loaded spans, but the sagging moment is 2.5 times larger: patterns matter</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The moment diagram for the pattern load: sagging in spans 1 and 3, hogging through span 2</li>
<li>The shear diagram with the large jumps at the interior supports</li>
<li>The deflection diagram: the unloaded middle span lifts upwards</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Compare with “Three equal spans, uniform load”. Now load only the middle span with 20 kN/m: the outer reactions come out <i>negative</i> (the ends try to lift off the supports), so they need hold-down anchors. When does an end reaction become negative?</p></div>
</article>
