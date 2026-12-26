+++
title = "Vibe coding 11: invented code and packages"
description = "AI can name functions and packages that do not exist, and attackers can use that. How to check before installing."
url = "/learn/vibe/made-up-code-and-packages/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 11
weight = 11
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Confident inventions
A model may call a function that does not exist, use an old version's options or cite a standard clause that says something else. Running the code catches the first; only reading the source catches the last.

</div>

<div class="tcard">

## Invented package names
A study of 576,000 code samples from 16 models found that the average share of recommended packages that **did not exist** was at least **5.2 % for commercial models and 21.7 % for open-source models**, with 205,474 different invented names ([Spracklen and others, USENIX Security 2025](https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen)). Newer models may differ, but the risk is real: an attacker can publish malware under an invented name and wait for someone to install it. This is often called *slopsquatting*.

</div>

<div class="tcard">

## Before you install

<ol class="flow"><li>Search the official index (for Python, pypi.org)</li><li class="is-ask">Does the exact name exist?<small>No: do not install anything similar by guesswork</small></li><li class="is-ask">Is it the project you meant, with history, source code and users?<small>No: stop</small></li><li>Prefer the standard library or a well-known package</li><li>Install in a virtual environment</li></ol>
<p class="flow-cap">Checking a suggested package</p>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The AI suggests <code>pip install hydro-easy-calc</code>. What first?</p><button type="button" data-ok>Check that it is real and trustworthy</button><button type="button">Install it and see</button><p class="quiz-why" hidden>Installing can run code on your computer.</p></div>

<div class="quiz-q"><p>Does a package existing prove it is safe?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>A squatter's package exists too.</p></div>

</div>

</article>
