+++
title = "Data science 14: using AI"
description = "What an AI assistant does well in data work, what it does badly and how to stay in charge."
url = "/learn/data/using-ai-for-data-analysis/"
layout = "tool"
tool = "codelesson"
subject = "data"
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

AI assistants can write pandas and plotting code, explain errors and suggest methods. They do not know how your data was measured.

</div>

<div class="tcard">

## Good uses
| Task | Why it works |
|---|---|
| "How do I pivot this table?" | common, easy to check |
| Explaining an error message | you can run the fix |
| Drafting a chart | you can see the result |
| Listing checks for a dataset | a useful reminder |
| Explaining a method in plain words | compare with a textbook |

</div>

<div class="tcard">

## Risky uses
| Task | Why |
|---|---|
| "Analyse this and tell me the conclusion" | it may invent reasons |
| Choosing how to treat missing or odd values | that needs field knowledge |
| Reading numbers out of a long pasted table | it can misread or miscount |
| Anything on private data | it leaves your computer |

</div>

<div class="tcard">

## The rule that matters
**Let AI write the code; let the code compute the numbers.** A number typed out by a chatbot is a claim. A number printed by code you can read and rerun is a result.


<ol class="flow"><li>Describe the data and the question</li><li>Ask for code, not for conclusions</li><li>Read it and run it</li><li class="is-ask">Do the row counts, totals and a hand check agree?<small>No: find out why</small></li><li>Interpret it yourself</li></ol>
<p class="flow-cap">A safe loop</p>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which is safer for a total of 5 000 values?</p><button type="button" data-ok>Code that sums them</button><button type="button">Pasting them into a chat and asking</button><p class="quiz-why" hidden>Code is exact and repeatable.</p></div>

<div class="quiz-q"><p>Who decides how to treat odd values?</p><button type="button" data-ok>You, knowing how they were measured</button><button type="button">The AI alone</button><p class="quiz-why" hidden>It is a judgement about reality.</p></div>

</div>

</article>
