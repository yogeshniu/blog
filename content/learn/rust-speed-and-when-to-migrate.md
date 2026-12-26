+++
title = "Rust 19: speed, and when to migrate"
description = "Measure before rewriting: release builds, fair comparisons and the cases where Python is still the better choice."
url = "/learn/rust/speed-and-when-to-migrate/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 19
weight = 19
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Build for speed
A debug build (`cargo run`) is slow by design. Measure with `cargo run --release`.

```rust
use std::time::Instant;

fn main() {
    let start = Instant::now();
    let mut total = 0u64;
    for i in 0..1_000_000u64 {
        total += i * i % 7;
    }
    let elapsed = start.elapsed();
    println!("{total}");
    println!("took {elapsed:.1?}");
}
```

<p class="out-label">Output</p>

```text
1999998
took 13.4ms
```

</div>

<div class="tcard">

## Compare fairly
Time the same work with the same inputs, several times. NumPy already runs compiled code, so a NumPy program may gain little from a rewrite.

</div>

<div class="tcard">

## Should you migrate?

<ol class="flow"><li class="is-ask">Is the program actually too slow, unreliable or hard to share?<small>No: keep the Python</small></li><li class="is-ask">Have you measured where the time goes?<small>No: profile first</small></li><li class="is-ask">Would a better method or NumPy fix it?<small>No: consider Rust for the slow part</small></li><li>Rewrite that part only, and test it against the old one</li></ol>
<p class="flow-cap">Before rewriting in Rust</p>

</div>

<div class="tcard">

## Costs to count
- Time to learn and to write
- Who else can maintain it
- Fewer ready libraries for some science tasks

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which build do you time?</p><button type="button" data-ok><code>--release</code></button><button type="button">The debug build</button><p class="quiz-why" hidden>Debug builds skip optimisation.</p></div>

<div class="quiz-q"><p>A program is mostly NumPy array operations. A rewrite will…</p><button type="button" data-ok>Perhaps gain little</button><button type="button">Always be 100 times faster</button><p class="quiz-why" hidden>Measure instead of assuming.</p></div>

</div>

</article>
