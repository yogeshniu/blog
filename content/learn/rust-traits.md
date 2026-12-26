+++
title = "Rust 13: traits and generics"
description = "Shared behaviour with traits, and functions that work for any type that has it."
url = "/learn/rust/traits/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 13
weight = 13
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **trait** is a set of methods that different types promise to provide.

```rust
trait Shape {
    fn area(&self) -> f64;
    fn describe(&self) -> String {
        format!("area {:.2}", self.area())
    }
}

struct Rect { b: f64, d: f64 }
struct Circle { dia: f64 }

impl Shape for Rect {
    fn area(&self) -> f64 { self.b * self.d }
}
impl Shape for Circle {
    fn area(&self) -> f64 { std::f64::consts::PI * self.dia * self.dia / 4.0 }
}

fn total_area(shapes: &[Box<dyn Shape>]) -> f64 {
    shapes.iter().map(|s| s.area()).sum()
}

fn print_one<T: Shape>(s: &T) {
    println!("{}", s.describe());
}

fn main() {
    print_one(&Rect { b: 2.0, d: 3.0 });
    let all: Vec<Box<dyn Shape>> = vec![Box::new(Rect { b: 1.0, d: 1.0 }), Box::new(Circle { dia: 2.0 })];
    println!("{:.3}", total_area(&all));
}
```

<p class="out-label">Output</p>

```text
area 6.00
4.142
```

Python uses "duck typing": if it has `area()`, it works, and you find out when it does not. A trait states the promise and checks it before running.

- `T: Shape` makes a copy of the function for each type: fast.
- `Box<dyn Shape>` allows a mixed list.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What is a trait closest to?</p><button type="button" data-ok>A promised set of methods</button><button type="button">A variable</button><p class="quiz-why" hidden>Types implement it.</p></div>

<div class="quiz-q"><p>What does <code>T: Shape</code> mean?</p><button type="button" data-ok>Any type that implements Shape</button><button type="button">A type named Shape only</button><p class="quiz-why" hidden>This is a generic with a bound.</p></div>

</div>

</article>
