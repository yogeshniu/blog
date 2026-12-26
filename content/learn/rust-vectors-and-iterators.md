+++
title = "Rust 11: vectors and iterators"
description = "Lists in Rust and the filter, map and sum style that replaces Python comprehensions."
url = "/learn/rust/vectors-and-iterators/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 11
weight = 11
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A `Vec<T>` is a growable list of one type.

```rust
fn main() {
    let mut q = vec![12.0, 15.0, 9.0, 22.0];
    q.push(18.0);
    println!("{} items, first {}, slice {:?}", q.len(), q[0], &q[1..3]);
    let total: f64 = q.iter().sum();
    let max = q.iter().copied().fold(f64::MIN, f64::max);
    println!("mean {:.2}, max {max}", total / q.len() as f64);
    q.sort_by(|a, b| b.total_cmp(a));
    println!("{q:?}");
}
```

<p class="out-label">Output</p>

```text
5 items, first 12, slice [15.0, 9.0]
mean 15.20, max 22
[22.0, 18.0, 15.0, 12.0, 9.0]
```

</div>

<div class="tcard">

## Comprehension against iterator chain
```python
depths = [0.5, 1.0, 1.5, 2.0]
print([3.0 * y for y in depths if y > 0.8])
```

<p class="out-label">Output</p>

```text
[3.0, 4.5, 6.0]
```

```rust
fn main() {
    let depths = [0.5, 1.0, 1.5, 2.0];
    let areas: Vec<f64> = depths.iter().filter(|&&y| y > 0.8).map(|&y| 3.0 * y).collect();
    println!("{areas:?}");

    for (i, y) in depths.iter().enumerate() {
        println!("{i}: {y}");
    }
}
```

<p class="out-label">Output</p>

```text
[3.0, 4.5, 6.0]
0: 0.5
1: 1
2: 1.5
3: 2
```

`|y| 3.0 * y` is a closure, like `lambda y: 3.0 * y`. Nothing happens until something such as `collect` or `sum` asks for the results.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>.map()</code> do?</p><button type="button" data-ok>Changes each item</button><button type="button">Removes items</button><p class="quiz-why" hidden><code>filter</code> removes; <code>map</code> transforms.</p></div>

<div class="quiz-q"><p>Why <code>total_cmp</code> for sorting decimals?</p><button type="button" data-ok>Decimals include special values that have no normal order</button><button type="button">It is shorter</button><p class="quiz-why" hidden>Rust does not pretend <code>NaN</code> can be compared.</p></div>

</div>

</article>
