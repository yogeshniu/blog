+++
title = "Rust 4: decisions and loops"
description = "if as an expression, for over ranges and solving normal depth with a while loop."
url = "/learn/rust/decisions-and-loops/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 4
weight = 4
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## if gives a value
```rust
fn main() {
    let v = 4.2;
    let note = if v < 1.0 {
        "slow"
    } else if v <= 6.0 {
        "reasonable"
    } else {
        "fast"
    };
    println!("{note}");
}
```

<p class="out-label">Output</p>

```text
reasonable
```

No brackets around the test, but braces are required.

</div>

<div class="tcard">

## for and ranges
```rust
fn main() {
    let mut total = 0;
    for n in 1..=100 {
        total += n;
    }
    println!("{total}");

    for d in [1.0, 1.5, 2.0] {
        let v = 5.0 / (std::f64::consts::PI * d * d / 4.0);
        println!("{d:4.1}  {v:6.2}");
    }
}
```

<p class="out-label">Output</p>

```text
5050
 1.0    6.37
 1.5    2.83
 2.0    1.59
```

`1..5` stops before 5; `1..=5` includes it.

</div>

<div class="tcard">

## while: normal depth by bisection
```rust
fn manning_q(y: f64) -> f64 {
    let (b, n, s) = (3.0, 0.015, 0.001_f64);
    let a = b * y;
    let r = a / (b + 2.0 * y);
    a * r.powf(2.0 / 3.0) * s.sqrt() / n
}

fn main() {
    let (mut low, mut high) = (0.01, 10.0);
    while high - low > 0.0001 {
        let mid = (low + high) / 2.0;
        if manning_q(mid) < 8.0 { low = mid } else { high = mid }
    }
    println!("normal depth = {low:.3} m");
}
```

<p class="out-label">Output</p>

```text
normal depth = 1.524 m
```

The same method as in the [Python lesson](/learn/python/while-loops/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does the range <code>0..3</code> contain?</p><button type="button" data-ok>0, 1, 2</button><button type="button">0, 1, 2, 3</button><p class="quiz-why" hidden>The end is left out unless you write <code>..=</code>.</p></div>

<div class="quiz-q"><p>Can an <code>if</code> produce a value?</p><button type="button" data-ok>Yes</button><button type="button">No</button><p class="quiz-why" hidden>Every branch must then give the same type.</p></div>

</div>

</article>
