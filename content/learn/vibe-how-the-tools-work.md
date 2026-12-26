+++
title = "Vibe coding 2: how the tools work"
description = "Language models, context, tokens and agents in plain words, so you know why the tools succeed and fail."
url = "/learn/vibe/how-the-tools-work/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 2
weight = 2
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## The model
A **large language model** predicts likely next pieces of text. It learned from a very large amount of writing and code. It produces what is plausible, which is often right and sometimes confidently wrong.

</div>

<div class="tcard">

## Context
The model only sees what is in its **context**: your request, the files it has read, the output of commands. It does not know your site rules, your units or your client unless they are there.

</div>

<div class="tcard">

## Three kinds of tool
| Kind | What it does |
|---|---|
| Chat | you paste code in and copy answers out |
| Editor assistant | suggests lines and edits inside your files |
| Agent | reads files, edits them and runs commands in a loop |


<ol class="flow"><li>Read your request and some files</li><li>Plan a change</li><li>Edit and run it</li><li class="is-ask">Did it work?<small>No: read the error and try again</small></li><li>Report what it did</li></ol>
<p class="flow-cap">What an agent does</p>

</div>

<div class="tcard">

## What follows from this
- Give it the facts it cannot guess.
- A running check (tests) helps it more than a long explanation.
- The more it can do on your computer, the more its mistakes can cost.
- "It said it works" is not evidence. Output you have seen is.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why does the AI not know your company's units convention?</p><button type="button" data-ok>It is not in its context unless you give it</button><button type="button">It refuses to use it</button><p class="quiz-why" hidden>Put such rules in the request or a project notes file.</p></div>

<div class="quiz-q"><p>What is an agent?</p><button type="button" data-ok>A tool that can act in a loop: read, edit, run</button><button type="button">A person who sells software</button><p class="quiz-why" hidden>Acting is what makes it useful and risky.</p></div>

</div>

</article>
