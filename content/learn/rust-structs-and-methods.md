+++
title = "Rust 8: structs and methods"
description = "Group data into structs and add methods with impl, the Rust counterpart of Python classes."
url = "/learn/rust/structs-and-methods/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 8
weight = 8
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

```python
class Rect:
    def __init__(self, b, d):
        self.b, self.d = b, d

    def second_moment(self):
        return self.b * self.d**3 / 12

print(f"{Rect(230, 450).second_moment():.3e}")
```

<p class="out-label">Output</p>

```text
1.747e+09
```

In Rust the data and the methods are written separately.

```rust
struct Rect {
    b: f64,
    d: f64,
}

impl Rect {
    fn new(b: f64, d: f64) -> Self {
        Rect { b, d }
    }
    fn area(&self) -> f64 {
        self.b * self.d
    }
    fn second_moment(&self) -> f64 {
        self.b * self.d.powi(3) / 12.0
    }
    fn deepen(&mut self, extra: f64) {
        self.d += extra;
    }
}

fn main() {
    let mut beam = Rect::new(230.0, 450.0);
    println!("{:.0} mm2  {:.3e} mm4", beam.area(), beam.second_moment());
    beam.deepen(50.0);
    println!("{:.3e} mm4", beam.second_moment());
}
```

<p class="out-label">Output</p>

```text
103500 mm2  1.747e9 mm4
2.396e9 mm4
```

`&self` reads the object, `&mut self` changes it. `Rect::new` is a normal function used as a constructor.

</div>

<div class="tcard">

## Printing a struct
```rust
#[derive(Debug, Clone)]
struct Footing {
    name: String,
    volume: f64,
}

fn main() {
    let f = Footing { name: "F1".to_string(), volume: 0.9 };
    let g = f.clone();
    println!("{f:?}");
    println!("{} {}", g.name, g.volume);
}
```

<p class="out-label">Output</p>

```text
Footing { name: "F1", volume: 0.9 }
F1 0.9
```

`derive` asks the compiler to write printing and copying code, like a Python dataclass.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which method can change the struct?</p><button type="button" data-ok>One taking <code>&amp;mut self</code></button><button type="button">One taking <code>&amp;self</code></button><p class="quiz-why" hidden>The signature tells you what a call may do.</p></div>

<div class="quiz-q"><p>What does <code>#[derive(Debug)]</code> give?</p><button type="button" data-ok>Printing with <code>{:?}</code></button><button type="button">Faster code</button><p class="quiz-why" hidden>Useful while developing.</p></div>

</div>

</article>
