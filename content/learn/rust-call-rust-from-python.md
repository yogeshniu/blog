+++
title = "Rust 20: using Rust from Python"
description = "Keep Python for the script and call a fast Rust function from it with ctypes, plus what to learn next."
url = "/learn/rust/call-rust-from-python/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 20
weight = 20
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

You do not have to choose one language. Write the heavy part in Rust, keep the rest in Python.

</div>

<div class="tcard">

## The Rust library
```rust
// pipe.rs
#[unsafe(no_mangle)]
pub extern "C" fn velocity(q: f64, diameter: f64) -> f64 {
    q / (std::f64::consts::PI * diameter * diameter / 4.0)
}
```

Build it as a shared library:

```text
rustc --crate-type cdylib -O pipe.rs
```

This makes `pipe.dll` on Windows, `libpipe.so` on Linux, `libpipe.dylib` on macOS.

</div>

<div class="tcard">

## Call it from Python
```python
import ctypes

lib = ctypes.CDLL("./pipe.dll")            # or ./libpipe.so
lib.velocity.argtypes = [ctypes.c_double, ctypes.c_double]
lib.velocity.restype = ctypes.c_double
print(round(lib.velocity(6.0, 2.0), 3))     # 1.91
```

`extern "C"` and `no_mangle` make the function findable from outside. The types in `argtypes` must match exactly: a mismatch can crash Python or give nonsense, and the compiler cannot check it for you.

For larger projects, [PyO3](https://pyo3.rs/) with [maturin](https://www.maturin.rs/) builds proper Python modules and handles lists, text and errors.

</div>

<div class="tcard">

## Where next
- [The Rust Programming Language](https://doc.rust-lang.org/book/), the official free book
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/)
- [Rustlings](https://rustlings.rust-lang.org/), small exercises
- Rewrite one of your own small scripts, with tests

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>argtypes</code> do?</p><button type="button" data-ok>Tells Python what types the Rust function takes</button><button type="button">Compiles the Rust code</button><p class="quiz-why" hidden>Wrong types here are dangerous.</p></div>

<div class="quiz-q"><p>What is a sensible first mixed design?</p><button type="button" data-ok>Python for the script, Rust for the slow calculation</button><button type="button">Rewrite the plotting in Rust first</button><p class="quiz-why" hidden>Move only what gains from it.</p></div>

</div>

</article>
