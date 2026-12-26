+++
title = "Rust 9: enums and match"
description = "Describe one-of-several cases with enums, and let match make sure you handle every one."
url = "/learn/rust/enums-and-match/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 9
weight = 9
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

An **enum** is a value that is one of several kinds, each possibly with its own data.

```rust
enum Section {
    Rect { b: f64, d: f64 },
    Circle { dia: f64 },
}

fn area(s: &Section) -> f64 {
    match s {
        Section::Rect { b, d } => b * d,
        Section::Circle { dia } => std::f64::consts::PI * dia * dia / 4.0,
    }
}

fn main() {
    let list = [Section::Rect { b: 200.0, d: 400.0 }, Section::Circle { dia: 300.0 }];
    for s in &list {
        println!("{:.0} mm2", area(s));
    }
}
```

<p class="out-label">Output</p>

```text
80000 mm2
70686 mm2
```

</div>

<div class="tcard">

## match must be complete
```rust
enum Lining { Concrete, Steel, Earth }

fn n_value(l: Lining) -> f64 {
    match l {
        Lining::Concrete => 0.013,
        Lining::Steel => 0.012,
    }
}

fn main() {
    println!("{}", n_value(Lining::Earth));
}
```

<p class="out-label">Compiler says</p>

```text
error[E0004]: non-exhaustive patterns: `Lining::Earth` not covered
```

Add a new kind later, and the compiler shows every place that must be updated. A Python `if / elif` chain would silently fall through.

</div>

<div class="tcard">

## Matching values
```rust
fn main() {
    let mark = 72;
    let grade = match mark {
        80..=100 => "Distinction",
        40..=79 => "Pass",
        _ => "Fail",
    };
    println!("{grade}");
}
```

<p class="out-label">Output</p>

```text
Pass
```

`_` means "anything else".

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What happens if a <code>match</code> misses a case?</p><button type="button" data-ok>It does not compile</button><button type="button">It returns None</button><p class="quiz-why" hidden>Every possibility must be covered.</p></div>

<div class="quiz-q"><p>Can each enum case hold different data?</p><button type="button" data-ok>Yes</button><button type="button">No</button><p class="quiz-why" hidden>That is what makes them powerful.</p></div>

</div>

</article>
