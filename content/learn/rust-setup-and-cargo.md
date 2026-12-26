+++
title = "Rust 1: why Rust, and setup"
description = "What Rust offers a Python user, how to install it and how Cargo builds and runs a project."
url = "/learn/rust/setup-and-cargo/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 1
weight = 1
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Rust** is a compiled language. The compiler checks your whole program before it runs, and the result is fast. It asks more of you at the start than Python does.

</div>

<div class="tcard">

## Python and Rust
| | Python | Rust |
|---|---|---|
| Runs | through an interpreter | as a compiled program |
| Types | checked while running | checked before running |
| Speed of plain loops | slow | fast |
| Writing a quick idea | very quick | slower |

Move to Rust when speed, reliability or a single program file matters. Keep Python for exploring data and quick scripts.

</div>

<div class="tcard">

## Install
Get **rustup** from [rustup.rs](https://rustup.rs/). On Windows the installer explains which build tools it needs.

</div>

<div class="tcard">

## Cargo, the project tool
```text
cargo new hello      make a project
cd hello
cargo run            build and run
cargo test           run the tests
cargo build --release   build the fast version
```

</div>

<div class="tcard">

## The first program
`cargo new` creates `src/main.rs` with a hello-world line. Change it to:

```rust
fn main() {
    println!("Hello, engineer!");
    println!("{}", 2 + 3 * 4);
}
```

<p class="out-label">Output</p>

```text
Hello, engineer!
14
```

Every program starts at `main`. `println!` ends with `!` because it is a **macro**. Statements end with `;`, and blocks use `{}` where Python uses indentation.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>When does Rust check types?</p><button type="button" data-ok>Before the program runs</button><button type="button">While it runs</button><p class="quiz-why" hidden>Type mistakes stop the build.</p></div>

<div class="quiz-q"><p>Which command builds and runs a project?</p><button type="button" data-ok><code>cargo run</code></button><button type="button"><code>cargo new</code></button><p class="quiz-why" hidden><code>new</code> only creates the project.</p></div>

</div>

</article>
