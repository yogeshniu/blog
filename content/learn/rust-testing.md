+++
title = "Rust 15: testing"
description = "Write tests next to your code and run them with cargo test."
url = "/learn/rust/testing/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 15
weight = 15
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Tests are built into Rust.

```rust
fn moment_udl(w: f64, l: f64) -> f64 {
    w * l * l / 8.0
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn known_value() {
        assert!((moment_udl(10.0, 4.0) - 20.0).abs() < 1e-9);
    }

    #[test]
    fn double_span_four_times_moment() {
        let ratio = moment_udl(10.0, 8.0) / moment_udl(10.0, 4.0);
        assert!((ratio - 4.0).abs() < 1e-9);
    }

    #[test]
    fn no_load() {
        assert_eq!(moment_udl(0.0, 4.0), 0.0);
    }
}
```

<p class="out-label">Output</p>

```text
running 3 tests
test tests::double_span_four_times_moment ... ok
test tests::known_value ... ok
test tests::no_load ... ok

test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out
```

`cargo test` builds and runs every function marked `#[test]`. `#[cfg(test)]` keeps the test module out of the finished program.

</div>

<div class="tcard">

## Migrating? Test both
Take known inputs, record what your Python program gives, and make the Rust tests expect the same values within a small tolerance. Check a few by hand too: otherwise you only copy any Python mistake.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which attribute marks a test?</p><button type="button" data-ok><code>#[test]</code></button><button type="button"><code>def test_</code></button><p class="quiz-why" hidden>Python's tools find tests by name; Rust by attribute.</p></div>

<div class="quiz-q"><p>Why compare decimals with a tolerance?</p><button type="button" data-ok>Rounding differs slightly</button><button type="button">Rust has no <code>==</code></button><p class="quiz-why" hidden>The same as in Python.</p></div>

</div>

</article>
