+++
title = "Rust 6: borrowing"
description = "Lend a value with & and &mut instead of giving it away, and the rule of one writer or many readers."
url = "/learn/rust/borrowing/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 6
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Borrowing** lets a function use a value without taking it.

</div>

<div class="tcard">

## Shared borrow: read only
```rust
fn total(loads: &[f64]) -> f64 {
    loads.iter().sum()
}

fn main() {
    let loads = vec![5.0, 8.0, 2.5];
    println!("{}", total(&loads));
    println!("{loads:?}");        // still ours
}
```

<p class="out-label">Output</p>

```text
15.5
[5.0, 8.0, 2.5]
```

</div>

<div class="tcard">

## Mutable borrow: may change
```rust
fn add_self_weight(loads: &mut Vec<f64>, w: f64) {
    loads.push(w);
}

fn main() {
    let mut loads = vec![5.0];
    add_self_weight(&mut loads, 2.4);
    println!("{loads:?}");
}
```

<p class="out-label">Output</p>

```text
[5.0, 2.4]
```

</div>

<div class="tcard">

## The rule
At one moment you may have **many readers** or **one writer**, not both.

```rust
fn main() {
    let mut loads = vec![5.0, 8.0];
    let first = &loads[0];
    loads.push(1.0);
    println!("{first}");
}
```

<p class="out-label">Compiler says</p>

```text
error[E0502]: cannot borrow `loads` as mutable because it is also borrowed as immutable
```

Adding an item may move the whole list in memory, which would leave `first` pointing at nothing. Python lets you do similar things and surprises you later; Rust stops it at build time.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>&amp;x</code> mean?</p><button type="button" data-ok>Lend x for reading</button><button type="button">Copy x</button><p class="quiz-why" hidden>The owner keeps it.</p></div>

<div class="quiz-q"><p>Can two <code>&amp;mut</code> borrows of one value be in use at the same time?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>This prevents a whole class of bugs.</p></div>

</div>

</article>
