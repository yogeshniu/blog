+++
title = "Rust 7: text"
description = "String and &str, formatting, splitting and turning typed text into numbers safely."
url = "/learn/rust/strings/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 7
weight = 7
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Rust has two main text types. **`String`** owns text you can change. **`&str`** is a borrowed view of text, such as `"abc"` written in the code.

</div>

<div class="tcard">

## Common operations
```rust
fn main() {
    let station = String::from("River Gauge 07");
    println!("{}", station.len());
    println!("{}", station.to_uppercase());
    println!("{}", station.replace("07", "08"));
    let parts: Vec<&str> = station.split_whitespace().collect();
    println!("{parts:?}");
}
```

<p class="out-label">Output</p>

```text
14
RIVER GAUGE 07
River Gauge 08
["River", "Gauge", "07"]
```

Text is stored as UTF-8, so you cannot write `station[0]`. Use `.chars()` to walk through characters.

</div>

<div class="tcard">

## Formatting
```rust
fn main() {
    let (flow, head) = (12.34567, 40.0);
    let power = 9.81 * flow * head * 0.85 / 1000.0;
    println!("Flow {flow:.2} m3/s, head {head} m");
    println!("Power = {power:.2} MW");
    println!("{:<8}{:>8}", "Unit", "MW");
    println!("{:<8}{power:>8.2}", "U1");
}
```

<p class="out-label">Output</p>

```text
Flow 12.35 m3/s, head 40 m
Power = 4.12 MW
Unit          MW
U1          4.12
```

Much like Python f-strings.

</div>

<div class="tcard">

## Text to number
```rust
fn main() {
    let raw = "  14.20 m3/s ";
    let first = raw.split_whitespace().next().unwrap_or("");
    match first.parse::<f64>() {
        Ok(v) => println!("{}", v + 1.0),
        Err(_) => println!("not a number"),
    }
}
```

<p class="out-label">Output</p>

```text
15.2
```

`parse` can fail, so it returns a result you must handle (lesson 10).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which type would a function use to only read some text?</p><button type="button" data-ok><code>&amp;str</code></button><button type="button"><code>String</code></button><p class="quiz-why" hidden>Taking <code>&amp;str</code> accepts both without copying.</p></div>

<div class="quiz-q"><p>What does <code>"abc".parse::&lt;f64&gt;()</code> return?</p><button type="button" data-ok>An error value</button><button type="button">0</button><p class="quiz-why" hidden>You decide what to do with it.</p></div>

</div>

</article>
