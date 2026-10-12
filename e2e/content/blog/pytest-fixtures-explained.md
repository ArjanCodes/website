---
title: Pytest Fixtures Explained
description: Build test data once and share it across tests with fixtures.
pubDate: "2024-06-03"
image: "./pytest-fixtures-explained.jpg"
alt: A green placeholder image.
tags:
  - python
  - software testing
---

A fixture is a function that builds something a test needs. Pytest runs it before the test and passes the result in as an argument. You declare a fixture with the `pytest.fixture` decorator and name it like any other function.

Fixtures keep tests short. Each test states what it needs and nothing else. When the setup changes, you change one fixture instead of every test that used it.

Fixtures can depend on other fixtures. A database fixture can ask for a connection fixture, and pytest resolves the chain for you. Set a scope when the setup is slow, so pytest builds it once per module or session.
