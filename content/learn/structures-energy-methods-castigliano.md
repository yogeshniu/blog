+++
title = "Energy methods"
description = "A loaded structure stores strain energy. Use it to find deflections (Castigliano's theorem), see why Clapeyron's work rule holds, and verify Maxwell's reciprocal theorem."
url = "/learn/structures/energy-methods-castigliano/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 11
weight = 11
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='cantilever-point';</script>
<div class="tcard"><p>When loads deform an elastic structure they do <b>work</b>, and that work is stored inside as <b>strain energy</b> U (it is given back if the loads are removed).</p><p class="hd-eq">Bending:   U = ∫ M² / (2 E I) dx        Axial force:   U = Σ F² L / (2 E A)</p>
<h3>Three useful results</h3><ul>
<li><b>Clapeyron:</b> for loads applied slowly, U = ½ Σ (load × the deflection under it). The ½ appears because the force grows from zero.</li>
<li><b>Castigliano's theorem:</b> the deflection at a load, in the direction of the load, is the partial derivative of U with respect to that load: <b>Δ = ∂U/∂P</b>. For a rotation use the moment: θ = ∂U/∂M. To find a deflection where there is no load, add an imaginary load P, differentiate, then set P = 0.</li>
<li><b>Maxwell and Betti (reciprocity):</b> the deflection at B due to a unit load at A equals the deflection at A due to a unit load at B.</li>
</ul>
<p>Energy methods also solve indeterminate structures: the redundant force makes U a minimum (the <b>theorem of least work</b>, ∂U/∂X = 0).</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Cantilever, L = 4 m, tip load P = 15 kN, EI = 20 000 kN·m²</li>
</ul>
<h3>Results</h3><ul>
<li>M = −P x, so U = ∫0..L P² x² / (2EI) dx = P² L³ / (6 E I) = 225 × 64 / 120 000 = <b>0.12 kN·m</b> (the calculator's “strain energy” tile shows 0.12)</li>
<li>Castigliano: Δ = ∂U/∂P = P L³ / (3 E I) = 15 × 64 / 60 000 = <b>0.016 m = 16 mm</b> ✓</li>
<li>Clapeyron: ½ P Δ = ½ × 15 × 0.016 = <b>0.12 kN·m</b> ✓ the same as U</li>
<li>Reciprocity example: on a beam of length 10 m supported at x = 0 and x = 7 m (EI = 20 000), a 1 kN load at x = 2 m deflects x = 9 m by 0.2143 mm; a 1 kN load at x = 9 m deflects x = 2 m by exactly the same 0.2143 mm</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The “strain energy stored” tile for any beam you build</li>
<li>The simply supported example “uniform load” stores w²L⁵ / (240EI) = 0.162 kN·m; the fixed-fixed one stores w²L⁵ / (1440EI) = 0.027 kN·m: fixing the ends stores six times less energy</li>
<li>The deflection tiles to confirm ½ΣPΔ</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Double the tip load to 30 kN: the energy becomes four times larger (U ∝ P²) and the deflection only doubles. Then, using the “Overhang” example, put a 1 kN load at x = 2 and read the deflection at x = 8 from the hover readout, then move the load to x = 8 and read at x = 2.</p></div>
</article>
