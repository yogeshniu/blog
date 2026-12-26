+++
title = "Think 7: searching and sorting"
description = "Linear and binary search, how sorting works, and why a sorted list changes what is possible."
url = "/learn/python/think-searching-and-sorting/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 39
weight = 39
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Linear search
Look at each item in turn. Works on any list.

```python
def linear(items, target):
    for i, x in enumerate(items):
        if x == target:
            return i
    return -1

print(linear([8, 3, 9, 1], 9))
```

<p class="out-label">Output</p>

```text
2
```

</div>

<div class="tcard">

## Binary search
On a **sorted** list, look in the middle and throw away half.

```python
def binary(items, target):
    low, high, looks = 0, len(items) - 1, 0
    while low <= high:
        mid = (low + high) // 2
        looks += 1
        if items[mid] == target:
            return mid, looks
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1, looks

print(binary(list(range(1_000_000)), 765_432))
```

<p class="out-label">Output</p>

```text
(765432, 17)
```

A million items in about twenty looks.

<svg class="em-svg" viewBox="0 0 460 130" role="img" aria-label="Binary search keeps halving the part of the list that can hold the answer" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 15H440V40H20ZM230 55H440V80H230ZM230 95H335V120H230Z"/><g stroke="none" fill="currentColor" font-size="14"><text x="28" y="33">all items: check the middle</text><text x="238" y="73">keep the upper half</text><text x="238" y="113">half again</text></g></svg>

</div>

<div class="tcard">

## A simple sort
```python
def selection_sort(items):
    a = items[:]
    for i in range(len(a)):
        smallest = min(range(i, len(a)), key=a.__getitem__)
        a[i], a[smallest] = a[smallest], a[i]
        print(a)
    return a

selection_sort([4, 1, 3, 2])
```

<p class="out-label">Output</p>

```text
[1, 4, 3, 2]
[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3, 4]
```

In real programs use `sorted()`: it is much faster.

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>What does binary search need?</p><button type="button" data-ok>A sorted list</button><button type="button">Only numbers</button><button type="button">A set</button><p class="quiz-why" hidden>Without order you cannot know which half to discard.</p></div>

<div class="quiz-q"><p>About how many looks for 1 000 sorted items at most?</p><button type="button" data-ok>10</button><button type="button">100</button><button type="button">500</button><p class="quiz-why" hidden>2 to the power 10 is 1024.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>Guess a number from 1 to 100 with "higher" or "lower" answers. How many guesses are always enough?</summary>

Seven, because 2 to the power 7 is 128, which covers 100.

</details>

</div>

</article>
