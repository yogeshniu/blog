+++
title = "Rust 16: moving a Python program"
description = "A method for rewriting a Python script in Rust, shown on a footing volume report."
url = "/learn/rust/python-to-rust-side-by-side/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 16
weight = 16
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Do not translate a large program in one go.


<ol class="flow"><li>Make sure the Python version has tests or saved results</li><li>Choose one small, slow or important part</li><li>Write the types first: what goes in, what comes out</li><li>Translate, then compare outputs on the same inputs</li><li class="is-ask">Do the results match?<small>No: find out which version is right</small></li><li>Move to the next part</li></ol>
<p class="flow-cap">A safe migration</p>

</div>

<div class="tcard">

## The Python program
```python
def volume(f):
    L, B, D, n = f
    if min(L, B, D) <= 0:
        raise ValueError("bad size")
    return L * B * D * n * 1.05

footings = [("F1", (1.5, 1.5, 0.4, 12)), ("F2", (2.0, 2.0, 0.5, 4))]
total = 0
for name, f in footings:
    v = volume(f)
    total += v
    print(f"{name:<6}{v:>9.2f}")
print(f"total {total:>9.2f}")
```

<p class="out-label">Output</p>

```text
F1        11.34
F2         8.40
total     19.74
```

</div>

<div class="tcard">

## The same in Rust
```rust
const WASTE: f64 = 1.05;

struct Footing {
    name: &'static str,
    l: f64,
    b: f64,
    d: f64,
    count: u32,
}

fn volume(f: &Footing) -> Result<f64, String> {
    if f.l <= 0.0 || f.b <= 0.0 || f.d <= 0.0 {
        return Err(format!("bad size in {}", f.name));
    }
    Ok(f.l * f.b * f.d * f.count as f64 * WASTE)
}

fn main() -> Result<(), String> {
    let footings = [
        Footing { name: "F1", l: 1.5, b: 1.5, d: 0.4, count: 12 },
        Footing { name: "F2", l: 2.0, b: 2.0, d: 0.5, count: 4 },
    ];
    let mut total = 0.0;
    for f in &footings {
        let v = volume(f)?;
        total += v;
        println!("{:<6}{v:>9.2}", f.name);
    }
    println!("total {total:>9.2}");
    Ok(())
}
```

<p class="out-label">Output</p>

```text
F1        11.34
F2         8.40
total     19.74
```

The outputs match. Notice what Rust added: the count cannot be negative, and the error case is visible in the signature.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What should exist before rewriting?</p><button type="button" data-ok>Known results to compare with</button><button type="button">Nothing</button><p class="quiz-why" hidden>Without them you cannot tell whether the new version is right.</p></div>

<div class="quiz-q"><p>Which part should you move first?</p><button type="button" data-ok>A small one that matters</button><button type="button">Everything at once</button><p class="quiz-why" hidden>Small parts can be checked.</p></div>

</div>

</article>
