+++
title = "Critical submergence of an intake"
description = "Gordon's and Reddy and Pickford's rules for the water depth an intake needs, with a worked example and a calculator that plots your intake."
url = "/learn/outlets/critical-submergence/"
layout = "tool"
tool = "vortexlab"
subject = "outlets"
lesson = true
practice = false
part = 6
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p><b>Critical submergence</b> is the smallest depth of water above the top of the intake that avoids troublesome vortices.</p><h3>1. Gordon (1970), for power intakes</h3><p class="hd-eq">S = C V √d</p><table><thead><tr><th>Approach flow</th><th>C (ft, s units)</th><th>C (m, s units)</th></tr></thead><tbody><tr><td>Straight (symmetrical)</td><td>0.3</td><td>0.543</td></tr><tr><td>From the side (unsymmetrical)</td><td>0.4</td><td>0.724</td></tr></tbody></table><p>S = water above the top of the gate, V = velocity at the gate (Plate C-35 uses the velocity in the conduit), d = gate or conduit height or diameter. The manual recommends the <b>side-approach (0.4) line for design</b>.</p><h3>2. Reddy and Pickford (1972), from pump sumps</h3><p class="hd-eq">With vortex prevention devices:  S / d ≥ F</p><p class="hd-eq">Without them:  S / d ≥ 1 + F,     F = V / √(g d)</p><p>Here both S and d are taken at the entrance of the inlet bell mouth, and d is the inlet diameter.</p><h3>3. Model study</h3><p>The manual suggests one in questionable cases.</p></div>
<div class="tcard"><h2>Worked example</h2><p>A rectangular intake gate 4 m high and 4 m wide passes 60 m³/s. The lowest water level is 5 m above the top of the gate.</p><ul><li>V = 60 / 16 = <b>3.75 m/s</b></li><li>F = 3.75 / √(9.81 × 4) = <b>0.60</b></li><li>Gordon, straight approach: 0.543 × 3.75 × √4 = <b>4.08 m</b></li><li>Gordon, side approach: 0.724 × 3.75 × √4 = <b>5.43 m</b></li><li>Reddy and Pickford: 2.39 m with a device, 6.39 m without</li><li>With 5 m of water the intake is safe only if the approach is straight. For design with a side approach, lower it by about 0.5 m or reduce the velocity.</li></ul></div>
<div class="tcard"><h2>Things to remember</h2><ul><li>Use the <b>lowest</b> operating level, not the full level.</li><li>Use the <b>largest</b> discharge that can happen at that level.</li><li>S is to the <b>top</b> of the opening, not to its centre.</li><li>Outside Gordon's data range (see the <a href="/learn/outlets/vortices-at-intakes/">previous lecture</a>) be careful.</li><li>The two methods come from different structures and can differ a lot. That is a reason to model-test important intakes.</li></ul></div>
<div class="tcard"><h2>Source and citation</h2><p>U.S. Army Corps of Engineers (1980). <i>Hydraulic Design of Reservoir Outlet Works</i>, Engineer Manual EM 1110-2-1602, Washington DC, 15 October 1980 (with Change 1, 15 March 1987, for Chapter 5). Para 4-3c and Plate C-35. <a href="https://www.publications.usace.army.mil/portals/76/publications/engineermanuals/em_1110-2-1602.pdf" target="_blank" rel="noopener">Official PDF</a>. The manual is a United States Government publication, approved for public release with unlimited distribution.</p><p>Gordon, J. L. (1970). Vortices at intakes. <i>Water Power</i>, April 1970, pp. 137-138. (The manual lists it as pp. 138-139.) The article is copyrighted, so its figures are not copied here: the sketches are redrawn and the chart shown is the Corps version.</p><p>Reddy, Y. R. and Pickford, J. A. (1972). Vortices at intakes in conventional sumps. <i>Water Power</i>, March 1972, pp. 108-109 (as cited in EM 1110-2-1602).</p><p>This lecture is a study summary in plain words. It is not a substitute for the manual, which is from 1980: check current codes before you design. Values are in US units where the manual uses them, with metric alongside.</p></div>
</article>
