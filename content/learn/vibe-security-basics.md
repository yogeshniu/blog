+++
title = "Vibe coding 12: security basics"
description = "The mistakes AI code commonly makes: trusting input, building queries from text and showing raw user text in pages."
url = "/learn/vibe/security-basics/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 12
weight = 12
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

You do not need to be a security expert to catch the common mistakes.

</div>

<div class="tcard">

## Never trust input
Anything typed, uploaded or sent to your program may be wrong or hostile. Check type, size and range.

</div>

<div class="tcard">

## Do not build commands from text
```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("create table users(name text, role text)")
db.executemany("insert into users values (?, ?)", [("asha", "student"), ("admin", "owner")])

typed = "x' or '1'='1"

unsafe = f"select name from users where name = '{typed}'"
print("unsafe:", db.execute(unsafe).fetchall())

safe = "select name from users where name = ?"
print("safe:  ", db.execute(safe, (typed,)).fetchall())
```

<p class="out-label">Output</p>

```text
unsafe: [('asha',), ('admin',)]
safe:   []
```

The first query returns **everyone**: the typed text became part of the command. The `?` keeps data as data. This is *SQL injection*. The same idea applies to shell commands and web pages.

</div>

<div class="tcard">

## Ask for it, then check
"Review this for injection, missing permission checks and exposed secrets." Then use real tools too: dependency and code scanners, and a person who knows security for anything that holds other people's data. The [NIST Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf) is a good reference.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>How do you pass user text into a database query?</p><button type="button" data-ok>As a parameter, with <code>?</code></button><button type="button">By joining strings</button><p class="quiz-why" hidden>Parameters cannot change the meaning of the command.</p></div>

<div class="quiz-q"><p>"The app is small, so security does not matter." True?</p><button type="button">Yes</button><button type="button" data-ok>No, if it is online or holds others' data</button><p class="quiz-why" hidden>Automated attacks do not care about size.</p></div>

</div>

</article>
