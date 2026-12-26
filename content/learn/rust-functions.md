+++
title = "Rust 3: functions"
description = "Define functions with typed arguments and return values, using power and pipe velocity as examples."
url = "/learn/rust/functions/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 3
weight = 3
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Signature
Types of every argument and of the result are written.

```python
def power_mw(q, h, eta):
    return 9.81 * q * h * eta / 1000

print(f"{power_mw(10, 50, 0.85):.3f}")
```

<p class="out-label">Output</p>

```text
4.169
```

```rust
fn power_mw(q: f64, h: f64, eta: f64) -> f64 {
    9.81 * q * h * eta / 1000.0
}

fn main() {
    println!("{:.3}", power_mw(10.0, 50.0, 0.85));
}
```

<p class="out-label">Output</p>

```text
4.169
```

The last line of a function, **without** `;`, is its value. `return` also works.

</div>

<div class="tcard">

## Methods on numbers
```rust
use std::f64::consts::PI;

fn velocity(q: f64, diameter: f64) -> f64 {
    q / (PI * diameter.powi(2) / 4.0)
}

fn main() {
    let v = velocity(6.0, 2.0);
    println!("v = {v:.2} m/s, velocity head = {:.3} m", v * v / (2.0 * 9.81));
    println!("{:.3}", 2.0_f64.sqrt());
}
```

<p class="out-label">Output</p>

```text
v = 1.91 m/s, velocity head = 0.186 m
1.414
```

`powi` raises to a whole power, `powf` to a decimal one.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What happens if you pass a whole number where <code>f64</code> is expected?</p><button type="button" data-ok>The program does not compile</button><button type="button">It is converted silently</button><p class="quiz-why" hidden>Write <code>10.0</code>, or convert with <code>as f64</code>.</p></div>

<div class="quiz-q"><p>How is a value usually returned?</p><button type="button" data-ok>As the last expression, without <code>;</code></button><button type="button">With <code>yield</code></button><p class="quiz-why" hidden>A semicolon would turn it into a statement.</p></div>

</div>

</article>
