+++
title = "Rust 17: reading a CSV file"
description = "Read a data file line by line with the standard library, skipping and counting bad rows."
url = "/learn/rust/reading-csv-files/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 17
weight = 17
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

```rust
use std::fs;

fn main() -> std::io::Result<()> {
    fs::write("flow.csv", "day,flow\n1,12.0\n2,15.5\n3,\n4,9.8\n")?;

    let text = fs::read_to_string("flow.csv")?;
    let mut flows = Vec::new();
    let mut skipped = 0;
    for line in text.lines().skip(1) {
        match line.split(',').nth(1).map(|s| s.trim().parse::<f64>()) {
            Some(Ok(v)) => flows.push(v),
            _ => skipped += 1,
        }
    }
    let mean = flows.iter().sum::<f64>() / flows.len() as f64;
    println!("{} rows, mean {mean:.2}, skipped {skipped}", flows.len());
    Ok(())
}
```

<p class="out-label">Output</p>

```text
3 rows, mean 12.43, skipped 1
```

- `?` passes file errors up instead of crashing.
- `skip(1)` drops the header line.
- Count what you skip, as in Python.

</div>

<div class="tcard">

## Real CSV files
Quoted fields and commas inside text break a simple `split(',')`. For real data use the [`csv` crate](https://crates.io/crates/csv), which handles them.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What happens to the row <code>3,</code> here?</p><button type="button" data-ok>It is counted as skipped</button><button type="button">It is read as 0</button><p class="quiz-why" hidden>An empty field is not a number.</p></div>

<div class="quiz-q"><p>When is <code>split(',')</code> not enough?</p><button type="button" data-ok>When fields are quoted and contain commas</button><button type="button">When there are many rows</button><p class="quiz-why" hidden>Use a proper CSV library.</p></div>

</div>

</article>
