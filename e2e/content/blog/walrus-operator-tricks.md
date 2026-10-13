---
title: Walrus Operator Tricks
description: Assign and test a value in one expression to keep loops short.
pubDate: "2025-03-10"
image: "./walrus-operator-tricks.jpg"
alt: A blue placeholder image.
tags:
  - python
  - syntax
---

The assignment expression lets you bind a name inside a condition.

It keeps a read loop short, because the read and the check happen on one line.

Use it with care. A plain assignment is often easier to read.

## Read loops

A read loop calls a function until it returns nothing. The `:=` operator binds the result and tests it in one step.

### Reading chunks

```python
while (chunk := stream.read(1024)):
    process(chunk)
```

The loop stops when `read` returns an empty value.

## When to avoid it

- The expression is long or nested.
- A plain assignment reads just as well.
- The name is used far from the condition.
