+++
title = "Python 32: build a command-line tool"
description = "Turn a script into a small tool with arguments, help text, input checks and a tidy project folder."
url = "/learn/python/command-line-tool/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 32
weight = 32
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Arguments with argparse
```python
import argparse

def build_parser():
    p = argparse.ArgumentParser(description="Power from flow and head.")
    p.add_argument("flow", type=float, help="m3/s")
    p.add_argument("head", type=float, help="net head, m")
    p.add_argument("--eta", type=float, default=0.85)
    return p

def main(argv=None):
    a = build_parser().parse_args(argv)
    if a.flow < 0 or a.head < 0 or not 0 < a.eta <= 1:
        raise SystemExit("check the inputs")
    print(f"{9.81 * a.flow * a.head * a.eta / 1000:.2f} MW")

main(["10", "50"])
main(["10", "50", "--eta", "0.9"])
```

<p class="out-label">Output</p>

```text
4.17 MW
4.41 MW
```

In a real file you call `main()` and type `python power.py 10 50` in the terminal. `--help` is made for you.

</div>

<div class="tcard">

## A project folder
```text
power-tool/
  README.md          what it does and how to run it
  requirements.txt   packages needed
  power.py           the program
  test_power.py      the tests
```

</div>

<div class="tcard">

## Before you share it
- Tests pass.
- No passwords or private data inside.
- The README shows one example with its expected output.
- Choose a licence if others may reuse it.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why take <code>argv</code> as a parameter of <code>main</code>?</p><button type="button" data-ok>So tests can call it with chosen arguments</button><button type="button">It is required by Python</button><p class="quiz-why" hidden><code>None</code> means: use what was typed in the terminal.</p></div>

<div class="quiz-q"><p>Where do secrets such as API keys belong?</p><button type="button" data-ok>Outside the code, for example in an environment variable</button><button type="button">In the README</button><p class="quiz-why" hidden>Code gets shared and copied.</p></div>

</div>

</article>
