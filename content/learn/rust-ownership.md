+++
title = "Rust 5: ownership"
description = "The idea Python users find new: each value has one owner, and moving it, cloning it or lending it."
url = "/learn/rust/ownership/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 5
weight = 5
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

In Python, many names can point to the same object and memory is cleaned up later. In Rust, **each value has one owner**. When the owner goes out of scope, the value is freed.

</div>

<div class="tcard">

## Moving
```rust
fn main() {
    let loads = vec![5.0, 8.0];
    let other = loads;          // ownership moves
    println!("{:?} {:?}", loads, other);
}
```

<p class="out-label">Compiler says</p>

```text
error[E0382]: borrow of moved value: `loads`
```

After the move, `loads` can no longer be used.

</div>

<div class="tcard">

## Clone when you need two
```rust
fn main() {
    let loads = vec![5.0, 8.0];
    let mut other = loads.clone();
    other.push(2.0);
    println!("{loads:?}");
    println!("{other:?}");
}
```

<p class="out-label">Output</p>

```text
[5.0, 8.0]
[5.0, 8.0, 2.0]
```

</div>

<div class="tcard">

## Small values are copied
Numbers and booleans are copied, so both stay usable.

```rust
fn main() {
    let a = 10;
    let b = a;
    println!("{a} {b}");
}
```

<p class="out-label">Output</p>

```text
10 10
```

<svg class="em-svg" viewBox="0 0 440 130" role="img" aria-label="Moving: the value passes from one name to another and the first name is no longer valid" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 20H130V55H20ZM20 80H130V115H20ZM270 50H420V85H270ZM132 97L265 70M253 66L266 70L256 79"/><path d="M135 37L260 60" stroke-dasharray="5 5"/><g stroke="none" fill="currentColor" font-size="14" text-anchor="middle"><text x="75" y="43">loads (gone)</text><text x="75" y="103">other</text><text x="345" y="73">[5.0, 8.0]</text></g></svg>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>After <code>let b = a;</code> where <code>a</code> is a vector, can you use <code>a</code>?</p><button type="button">Yes</button><button type="button" data-ok>No, it was moved</button><p class="quiz-why" hidden>Use <code>a.clone()</code> or lend it (next lesson).</p></div>

<div class="quiz-q"><p>Why does Rust do this?</p><button type="button" data-ok>To free memory safely without a garbage collector</button><button type="button">To make code shorter</button><p class="quiz-why" hidden>The compiler knows exactly when each value dies.</p></div>

</div>

</article>
