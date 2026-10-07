---
title: Rust Ownership Primer
description: Learn how each value has one owner and how borrowing works.
pubDate: "2024-11-05"
image: "./rust-ownership-primer.jpg"
alt: A green placeholder image.
tags:
  - rust
  - memory
---

Every value in Rust has exactly one owner.

When the owner goes out of scope, the value is dropped.

A borrow lets other code read the value without taking it.
