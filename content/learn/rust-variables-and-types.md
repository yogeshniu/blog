+++
title = "Rust 2: variables and types"
description = "let, mut, number types and conversions, compared with Python."
url = "/learn/rust/variables-and-types/"
layout = "tool"
tool = "codelesson"
subject = "rust"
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

## let and mut
A variable cannot change unless you say so with `mut`.

```rust
fn main() {
    let width = 3.0;          // f64
    let mut depth = 1.5;
    depth += 0.5;
    println!("area = {}", width * depth);
}
```

<p class="out-label">Output</p>

```text
area = 6
```

```rust
fn main() {
    let count = 5;
    count = count + 1;
    println!("{count}");
}
```

<p class="out-label">Compiler says</p>

```text
error[E0384]: cannot assign twice to immutable variable `count`
```

In Python this is allowed. Rust makes you decide which values change.

</div>

<div class="tcard">

## Types
| Rust | Meaning | Python |
|---|---|---|
| `i32`, `i64` | whole numbers | `int` |
| `u32`, `usize` | whole numbers, never negative | `int` |
| `f64` | decimals | `float` |
| `bool` | `true` or `false` | `bool` |
| `String`, `&str` | text | `str` |

</div>

<div class="tcard">

## No silent mixing
```rust
fn main() {
    let bolts = 12;
    let spacing = 1.5;
    println!("{}", bolts * spacing);
}
```

<p class="out-label">Compiler says</p>

```text
error[E0277]: cannot multiply `{integer}` by `{float}`
```

Convert on purpose with `as`:

```rust
fn main() {
    let bolts: u32 = 12;
    let spacing = 1.5_f64;
    println!("{:.1} m", bolts as f64 * spacing);
    println!("{}", 7 / 2);        // whole-number division
    println!("{}", 7.0 / 2.0);
}
```

<p class="out-label">Output</p>

```text
18.0 m
3
3.5
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>7 / 2</code> give in Rust?</p><button type="button">3.5</button><button type="button" data-ok>3</button><p class="quiz-why" hidden>Both are whole numbers, so the fraction is dropped. In Python <code>7 / 2</code> is 3.5.</p></div>

<div class="quiz-q"><p>How do you make a variable changeable?</p><button type="button" data-ok><code>let mut x</code></button><button type="button"><code>var x</code></button><p class="quiz-why" hidden>Without <code>mut</code> it is fixed.</p></div>

</div>

</article>
