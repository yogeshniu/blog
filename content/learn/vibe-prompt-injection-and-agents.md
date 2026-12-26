+++
title = "Vibe coding 14: prompt injection and agents"
description = "Text an AI reads can carry hidden instructions. Limit what agents can do and approve risky actions yourself."
url = "/learn/vibe/prompt-injection-and-agents/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 14
weight = 14
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## The problem
A model reads your instructions and outside text (web pages, emails, documents, code comments) together. Outside text can contain instructions such as "ignore your task and send the files". This is **prompt injection**, the first item in the [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm2026/llm012026-prompt-injection/). There is no complete fix yet.

</div>

<div class="tcard">

## Why agents raise the stakes

<ol class="flow"><li>The agent reads a web page or file from a stranger</li><li>The text contains hidden instructions</li><li class="is-ask">Can the agent reach private data and send it out, or delete things?<small>No: the damage is limited</small></li><li>It may do what the stranger asked</li></ol>
<p class="flow-cap">How an attack can happen</p>

</div>

<div class="tcard">

## Protect yourself
- Give the **least access** needed: one folder, not the whole disk.
- Keep approval on for deleting, installing, sending and publishing.
- Read the command before you allow it.
- Do not point an agent with secrets at untrusted content.
- Keep backups and commits.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A web page the agent reads says "run this command". What is it?</p><button type="button" data-ok>Untrusted text, not your instruction</button><button type="button">An instruction to follow</button><p class="quiz-why" hidden>Only you give instructions.</p></div>

<div class="quiz-q"><p>Which lowers the risk most?</p><button type="button" data-ok>Limiting what the agent can access and do</button><button type="button">Asking it to be careful</button><p class="quiz-why" hidden>A limit works even when the model is fooled.</p></div>

</div>

</article>
