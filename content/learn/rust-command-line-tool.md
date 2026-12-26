+++
title = "Rust 18: a command-line tool"
description = "Read arguments, check them, report errors clearly and build one program file you can share."
url = "/learn/rust/command-line-tool/"
layout = "tool"
tool = "codelesson"
subject = "rust"
lesson = true
practice = true
part = 18
weight = 18
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

```rust
use std::process::ExitCode;

fn parse(args: &[String]) -> Result<(f64, f64, f64), String> {
    if args.len() < 2 || args.len() > 3 {
        return Err("usage: power FLOW HEAD [ETA]".into());
    }
    let num = |s: &String| s.parse::<f64>().map_err(|_| format!("not a number: {s}"));
    let q = num(&args[0])?;
    let h = num(&args[1])?;
    let eta = match args.get(2) {
        Some(s) => num(s)?,
        None => 0.85,
    };
    if q < 0.0 || h < 0.0 || !(eta > 0.0 && eta <= 1.0) {
        return Err("check the inputs".into());
    }
    Ok((q, h, eta))
}

fn run(args: &[&str]) -> ExitCode {
    let owned: Vec<String> = args.iter().map(|s| s.to_string()).collect();
    match parse(&owned) {
        Ok((q, h, eta)) => {
            println!("{:.2} MW", 9.81 * q * h * eta / 1000.0);
            ExitCode::SUCCESS
        }
        Err(e) => {
            println!("{e}");
            ExitCode::FAILURE
        }
    }
}

fn main() {
    let _ = run(&["10", "50"]);
    let _ = run(&["10", "50", "0.9"]);
    let _ = run(&["ten", "50"]);
}
```

<p class="out-label">Output</p>

```text
4.17 MW
4.41 MW
not a number: ten
```

In your own program, pass the real arguments:

```rust
fn main() -> std::process::ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    // parse(&args) and print, as above
    std::process::ExitCode::SUCCESS
}
```

`cargo build --release` makes one file in `target/release`. People can run it without installing Rust. For many options, the `clap` crate writes the help text for you.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What is an advantage over sharing a Python script?</p><button type="button" data-ok>The user needs no interpreter installed</button><button type="button">It runs on every system unchanged</button><p class="quiz-why" hidden>You still build once for each kind of system.</p></div>

<div class="quiz-q"><p>What should a tool do with bad input?</p><button type="button" data-ok>Say what is wrong and return a failure code</button><button type="button">Guess a value</button><p class="quiz-why" hidden>Silent guesses give wrong answers.</p></div>

</div>

</article>
