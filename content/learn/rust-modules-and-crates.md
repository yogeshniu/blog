+++
title = "Rust 14: modules and crates"
description = "Organise code into modules, control what is public and add published libraries with Cargo."
url = "/learn/rust/modules-and-crates/"
layout = "tool"
tool = "codelesson"
subject = "rust"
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

## Modules
```rust
mod hydraulics {
    pub const G: f64 = 9.81;

    pub fn velocity_head(v: f64) -> f64 {
        square(v) / (2.0 * G)
    }

    fn square(x: f64) -> f64 {
        x * x
    }
}

use hydraulics::velocity_head;

fn main() {
    println!("{:.3}", velocity_head(3.0));
    println!("{}", hydraulics::G);
}
```

<p class="out-label">Output</p>

```text
0.459
9.81
```

Everything is private unless marked `pub`. In larger projects `mod hydraulics;` reads the module from `src/hydraulics.rs`.

</div>

<div class="tcard">

## Crates
A **crate** is a library or program. Published ones are on [crates.io](https://crates.io/).

```text
cargo add serde        add a library (writes Cargo.toml)
cargo build            download and compile it
cargo tree             see everything you now depend on
```

Check a crate before adding it: the exact name, its source repository, how widely it is used and its licence. Look-alike names exist, and building a crate can run its code.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A function in a module without <code>pub</code> is…</p><button type="button" data-ok>Usable only inside that module (and its children)</button><button type="button">Usable everywhere</button><p class="quiz-why" hidden>Private is the default.</p></div>

<div class="quiz-q"><p>Where are dependencies listed?</p><button type="button" data-ok><code>Cargo.toml</code></button><button type="button"><code>main.rs</code></button><p class="quiz-why" hidden><code>Cargo.lock</code> records the exact versions.</p></div>

</div>

</article>
