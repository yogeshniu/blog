+++
title = "Think 9: simulate step by step"
description = "Model something that changes in time with a loop: filling a water tank, with limits and checks."
url = "/learn/python/think-simulate-step-by-step/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 41
weight = 41
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A simulation keeps a **state** and updates it step after step.

</div>

<div class="tcard">

## A filling tank
A tank of 500 m³ receives water and supplies a village. Each hour:

new storage = old storage + inflow − demand, but never below 0 or above the capacity.


<ol class="flow"><li>Start with the old storage</li><li>Add the inflow, take the demand</li><li class="is-ask">Above capacity?<small>Yes: the extra spills</small></li><li class="is-ask">Below zero?<small>Yes: record a shortage</small></li><li>Save the new storage and go to the next hour</li></ol>
<p class="flow-cap">One time step</p>


```python
capacity = 500.0
storage = 200.0
inflow = [120, 120, 120, 120, 120, 40]     # m3 in each hour
demand = [30, 50, 90, 60, 40, 600]

spill = shortage = 0.0
for hour, (i, d) in enumerate(zip(inflow, demand), 1):
    storage += i - d
    if storage > capacity:
        spill += storage - capacity
        storage = capacity
    if storage < 0:
        shortage += -storage
        storage = 0
    print(f"hour {hour}: storage {storage:5.0f}")
print(f"spill {spill:.0f} m3, shortage {shortage:.0f} m3")
```

<p class="out-label">Output</p>

```text
hour 1: storage   290
hour 2: storage   360
hour 3: storage   390
hour 4: storage   450
hour 5: storage   500
hour 6: storage     0
spill 30 m3, shortage 60 m3
```

</div>

<div class="tcard">

## Always check the balance
Water cannot appear or vanish: start + inflow − supplied − spill = end.

```python
capacity, storage = 500.0, 200.0
inflow = [120, 120, 120, 120, 120, 40]
demand = [30, 50, 90, 60, 40, 600]
start, spill, shortage = storage, 0.0, 0.0
for i, d in zip(inflow, demand):
    storage += i - d
    spill += max(0, storage - capacity)
    shortage += max(0, -storage)
    storage = min(max(storage, 0), capacity)
supplied = sum(demand) - shortage
print(spill, shortage, storage)
print(start + sum(inflow) - supplied - spill == storage)
```

<p class="out-label">Output</p>

```text
30.0 60.0 0
True
```

This one line catches many mistakes in real models.

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>What is the "state" in this model?</p><button type="button" data-ok>The storage</button><button type="button">The capacity</button><button type="button">The hour</button><p class="quiz-why" hidden>It carries information from one step to the next.</p></div>

<div class="quiz-q"><p>Why check the water balance?</p><button type="button" data-ok>A mistake usually breaks it</button><button type="button">It makes the loop faster</button><p class="quiz-why" hidden>An independent check is worth more than reading the code again.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>Change the model so demand is only met down to a reserve of 50 m3. What changes?</summary>

Replace the zero test with a reserve test: if storage < 50, the difference is the shortage and storage = 50.

</details>

</div>

</article>
