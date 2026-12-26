+++
title = "Rust 10: errors with Option and Result"
description = "No None surprises and no hidden exceptions: missing values and failures are part of the type."
url = "/learn/rust/option-and-result/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 10
weight = 10
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Rust has no `None` hiding in any variable and no exceptions.

- `Option<T>`: `Some(value)` or `None`
- `Result<T, E>`: `Ok(value)` or `Err(error)`

</div>

<div class="tcard">

## Option
```rust
fn n_value(surface: &str) -> Option<f64> {
    match surface {
        "concrete" => Some(0.013),
        "steel" => Some(0.012),
        _ => None,
    }
}

fn main() {
    for s in ["concrete", "brick"] {
        match n_value(s) {
            Some(n) => println!("{s}: {n}"),
            None => println!("{s}: not in the table"),
        }
    }
    println!("{}", n_value("brick").unwrap_or(0.015));
}
```

<p class="out-label">Output</p>

```text
concrete: 0.013
brick: not in the table
0.015
```

</div>

<div class="tcard">

## Result and the ? operator
```rust
fn positive(text: &str) -> Result<f64, String> {
    let v: f64 = text.trim().parse().map_err(|_| format!("'{text}' is not a number"))?;
    if v <= 0.0 {
        return Err(format!("{v} must be positive"));
    }
    Ok(v)
}

fn velocity(q: &str, area: &str) -> Result<f64, String> {
    Ok(positive(q)? / positive(area)?)
}

fn main() {
    for (q, a) in [("6", "2"), ("6", "0"), ("six", "2")] {
        match velocity(q, a) {
            Ok(v) => println!("{v} m/s"),
            Err(e) => println!("error: {e}"),
        }
    }
}
```

<p class="out-label">Output</p>

```text
3 m/s
error: 0 must be positive
error: 'six' is not a number
```

`?` means: if this failed, return the error now.

</div>

<div class="tcard">

## unwrap
`unwrap()` takes the value and **stops the program** if there is none. Fine in experiments, risky in tools others use.

```rust
fn main() {
    let values: Vec<f64> = Vec::new();
    println!("{}", values.first().unwrap());
}
```

<p class="out-label">Output</p>

```text
called `Option::unwrap()` on a `None` value
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>?</code> do with an <code>Err</code>?</p><button type="button" data-ok>Returns it from the current function</button><button type="button">Ignores it</button><p class="quiz-why" hidden>The caller must then deal with it.</p></div>

<div class="quiz-q"><p>Which replaces Python's "might return None"?</p><button type="button" data-ok><code>Option</code></button><button type="button"><code>bool</code></button><p class="quiz-why" hidden>The compiler makes you handle the empty case.</p></div>

</div>

</article>
