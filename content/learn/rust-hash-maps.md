+++
title = "Rust 12: maps and sets"
description = "HashMap and HashSet, the Rust versions of dictionaries and sets, with counting."
url = "/learn/rust/hash-maps/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 12
weight = 12
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

```rust
use std::collections::{BTreeMap, HashMap, HashSet};

fn main() {
    let mut n = HashMap::new();
    n.insert("concrete", 0.013);
    n.insert("steel", 0.012);
    println!("{:?}", n.get("steel"));
    println!("{}", n.get("brick").copied().unwrap_or(0.015));

    let soils = ["clay", "sand", "clay", "gravel", "clay"];
    let mut count = BTreeMap::new();
    for s in soils {
        *count.entry(s).or_insert(0) += 1;
    }
    println!("{count:?}");

    let unique: HashSet<_> = soils.iter().collect();
    println!("{}", unique.len());
}
```

<p class="out-label">Output</p>

```text
Some(0.012)
0.015
{"clay": 3, "gravel": 1, "sand": 1}
3
```

| Python | Rust |
|---|---|
| `dict` | `HashMap` (no fixed order) or `BTreeMap` (sorted keys) |
| `set` | `HashSet` or `BTreeSet` |
| `d.get(k, 0)` | `d.get(k).copied().unwrap_or(0)` |
| `d[k] = d.get(k, 0) + 1` | `*d.entry(k).or_insert(0) += 1` |

A Python dictionary keeps the order you added items. A `HashMap` does not: use `BTreeMap` when you want sorted output.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which map prints keys in sorted order?</p><button type="button" data-ok><code>BTreeMap</code></button><button type="button"><code>HashMap</code></button><p class="quiz-why" hidden>HashMap order can differ from run to run.</p></div>

<div class="quiz-q"><p>What does <code>n.get("brick")</code> return when absent?</p><button type="button" data-ok><code>None</code></button><button type="button">0</button><p class="quiz-why" hidden>It returns an Option.</p></div>

</div>

</article>
