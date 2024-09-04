---
metadata:
  title: The Software Designer Mindset
  description: >-
    The Software Designer Mindset is a course that teaches you all about
    software architecture and shows you practical tips for building software
    products that are ready to operate at scale.
pageData:
  title: Become a senior developer
  description: >-
    Solve intricate software design challenges, craft code that's clean and easy
    to work on. Completely change the way you approach software design.
  imageUrl: /images/landing/tsdm-hero.webp
  imageAlt: The Software Designer Mindset
  primaryLink: "#offers"
  secondaryLink: /teams
testimonials:
  - name: Anonymous student
    description: >-
      Unlike other courses, the course is not language-oriented. I mean,
      although it is based on Python, the principles described here can be used
      with any programming language.
  - name: Joaquin
    title: Software developer
    description: >-
      I must admit that I'm a bit ashamed that I didn't do this sooner, I've
      been an 'ok' software developer for 9 years, but now I want to be a good
      software developer.
  - name: Salvador
    title: Software Engineer
    description: >-
      This course has provided me with tools that I didn't even consider when
      writing code. I now think about these concepts beforehand.
  - name: Matt
    title: Solution Architect
    description: >-
      It focused on the actual way of thinking about the problems, not just the
      mechanics of implementation, or dwelling on the beginner-type content. I
      usually never buy courses, only books, because the courses usually
      disappoint (not at all with this one!).
curriculum:
  - title: Mastering the Tools
    package:
      - basic
    sections:
      - title: Type Hints
        content: >-
          You'll explore types and type systems in programming, with a focus on dynamic typing versus static typing in languages like Java and C#. You'll see how types can improve code readability and prevent errors, while also diving into different typing paradigms. Plus, you'll learn how type annotations can enhance code quality and boost your productivity as a developer.
      - title: Data Types
        content: You'll learn how important data types are for handling data efficiently and understanding your code better. By exploring numerical types, text types, and limited state types, you'll see how they help you avoid performance issues, prevent precision errors, and make your code more readable and less prone to mistakes.
      - title: Data Structures
        content: >-
          Explore core data structures like lists, dictionaries, tuples, and sets, discussing their strengths, weaknesses, and best use cases for efficient software design. Additionally, you'll learn about key concepts such as mutability, order, and uniqueness.
      - title: Classes and Data Classes
        content: >-
          Explore Python classes, focusing on both data-focused and behavior-focused types, and their role as blueprints for creating objects. You'll also cover advanced features of data classes, alternative packages like Pydantic and attrs, memory optimization techniques, and the importance of encapsulation using underscores.
      - title: The Mighty Function
        content: >-
          You'll learn to appreciate the simplicity of functions over classes and explore key functional programming concepts like pure functions, higher-order functions, and partial function application to write more readable and maintainable code.
      - title: Inheritance and Abstractions
        content: >-
          Understand inheritance, a core concept in object-oriented programming where a class inherits properties and methods from another, offering benefits like code reusability and flexibility, but also potential complexity. You'll also learn how abstract base classes (ABCs) enforce method implementation and how protocols allow objects to conform to an interface without explicit inheritance, helping you write more modular and maintainable code.
      - title: Mixins
        content: >-
          Explore mixins, a pattern that uses multiple inheritance to inject behaviors into a class, offering horizontal class extension unlike traditional inheritance. Through practical examples like an employee management system, you'll see how mixins combine functionalities, while also addressing complexities such as order-dependent behavior, conflicts with instance variables, and challenges with typing systems.
  - title: The 7 Principles of Modern Software Design
    package:
      - basic
    description: >-
      The second part of the course presents the 7 Principles Of Modern Software
      Design. It takes many of the existing design principles and adapts them to
      the needs of the modern software designer. It goes way beyond
      object-oriented design by teaching you generic principles that apply to
      any programming language and paradigm, whether that's object-oriented,
      purely procedural, or functional. In this module, I'll cover:
    sections:
      - title: Favor Composition over Inheritance
        content: >-
          Effectively use inheritance and composition to create subclasses that extend existing classes by adding or overriding methods and properties. You'll also learn to avoid common misuse of inheritance, which can lead to tightly coupled, complex code.
      - title: High Cohesion
        content: >-
          Improve your code by focusing on cohesion, ensuring each part has a single responsibility for easier management and clarity. You'll learn about cohesion issues in functions and modules, and learn the importance of regular refactoring to maintain high cohesion, resulting in cleaner, more modular, and easier-to-update code.
      - title: Low Coupling
        content: >-
          Understand coupling—the dependency between different parts of code—and how low coupling leads to more independent, reusable, and modifiable modules. You'll explore various types of coupling and learn the principle of least knowledge (the law of Demeter) to strategically manage dependencies and design better software.

      - title: Start with the Data
        content: >-
          Improve your code by using inheritance and composition effectively, allowing subclasses to extend existing classes. You'll learn to avoid the misuse of inheritance, which can lead to tightly coupled, complex code, and understand how improper use often increases complexity.
      - title: Depend on Abstractions
        content: >-
          Learn key design principles for complex software across programming paradigms, focusing on abstraction to reduce coupling. Furthermore, you'll explore how to decouple code with protocols and abstract base classes, creating flexible and maintainable software by prioritizing core principles over specific design patterns.
      - title: Separate Creation from Use
        content: >-
          Improve your code's cohesion by separating object creation from usage, as combining them can lead to tightly coupled and harder-to-manage code. You'll explore techniques like the factory design pattern, creator functions, and dependency injection to help decouple object creation from usage, making your code easier to extend and maintain. Additionally, you'll learn about the open-closed principle, understanding that while this approach simplifies extending functionality, it can sometimes make core modifications more challenging.
      - title: Keep Things Simple
        content: >-
          Focus on writing simpler, more effective code by embracing simplicity without losing functionality. Think of simplicity as crafting code that's easy for you and others to understand, change, and test. You'll learn key principles like DRY (Don't Repeat Yourself), KISS (Keep It Simple, Stupid), and YAGNI (You Ain't Gonna Need It) to help you achieve simplicity.
  - title: Writing Complex Software
    package:
      - basic
    sections:
      - title: Project Scaffolding
        content: >-
          Organize your projects effectively by establishing a solid structure
          that supports growth and collaboration. Think of proper organization
          as creating a foundation that keeps your code manageable,
          maintainable, and scalable as your project expands. You'll learn how
          to set up a well-structured project, choose the right tools, and avoid
          common pitfalls, ensuring your Python development process stays smooth
          and controlled.
      - title: Organizing Your Code
        content: >-
          Proper organization here is key to keeping your codebase clear,
          maintainable, and scalable as your project evolves. In this lesson,
          you'll learn essential definitions, best practices, and how to avoid
          common mistakes, ensuring your code remains well-structured from the
          beginning.
      - title: Error Handling
        content: >-
          Managing errors and exceptions is vital in building robust software
          applications, with a key distinction between errors, which are
          critical issues, and exceptions, which can often be handled. You'll
          learn how to effectively use try-except blocks, custom error classes,
          and context managers in Python to enhance your code's reliability.
          You'll also see best practices for when, what, and how to raise and
          manage errors, helping you design more resilient software.
  - title: Mastering the Domain
    package:
      - complete
      - professional
    isNew: true
    description: >-
      This module elevates your understanding and the importance of
      domain-focused design in software development. You'll learn how to
      approach your projects with a deep understanding of the domain, ensuring
      that the solutions you create are not only functional but also aligned
      with the needs of your users or clients.
    sections:
      - title: Introduction to Domain Modeling
        content: >-
          An overview of what parts to expect from this module.
      - title: Domain Building Blocks
        content: >-
          In this lesson, you'll gain a solid understanding of the foundational building blocks of domain-centric design, an essential skill for any software developer. You’ll learn how to identify and work with entities, value objects, and aggregates—core concepts that help you structure and organize complex domain models.
      - title: Domain Modeling
        content: >-
          You'll learn how to effectively translate a domain into code by identifying core and supporting domains, determining key objects, entities, and aggregates, and understanding their relationships. You'll discover that domain modeling isn't about perfectly mirroring reality but simplifying and approximating it to create a manageable system.
      - title: Implementing Effective Domain Models
        content: >-
          In this lesson, you'll learn how to implement a domain model in code, recognizing that a direct one-to-one mapping between models and code structures isn't always possible. You'll explore how architectural patterns and design principles support domain-driven design in both object-oriented and functional programming. You'll understand the importance of iterating on your models and code as you gain new insights, allowing for flexibility and continuous refinement to better meet user needs.
      - title: "(BONUS) Collaboration and Communication Strategies"
        content: >-
          In this bonus lesson, you'll learn the importance of proactive communication in software development and how to effectively engage with users, customers, and stakeholders. Additionally, you'll understand the benefits of fostering a learning culture.
  - title: Developing an API
    package:
      - complete
      - professional
    description: >-
      This module truly takes the course to the next level, offering an
      in-depth, practical case study where I teach you how to build an API from
      scratch in Python. I'll go through the entire process with you covering
      every aspect.
    sections:
      - title: Introduction and Domain Model
        content: >-
          Why understanding the domain before you start developing is important,
          and how you can quickly create a model using dataclasses.
      - title: Project Scaffolding
        content: >-
          Complete scaffolding of an API product, learn to quickly set up an API
          server, integrate with a database, and design the data structures that
          you'll need.
      - title: Architecture
        content: >-
          Set up the architecture of the API, and structure your code
          accordingly, applying the principles you've learned in the first three
          modules to make the code future-proof.
      - title: Building out the System
        content: >-
          Create multiple endpoints, implement the basic operations of the API,
          using a clean architecture to nicely separate the different areas of
          the API.
      - title: Creating a Testable API
        content: >-
          Add unit tests to the API software to make the code more robust. Learn
          how architecture and design help make testing your code a lot easier.
      - title: Using AI Sparring
        content: >-
          Learn how to effectively use AI tools such as ChatGPT by asking 4
          types of questions that help you design great software.
  - title: Design Wins
    package:
      - complete
      - professional
    description: >-
      Adopt coding practices that prioritize clarity, simplicity, and
      maintainability. Focus on creating well-structured, efficient code by
      following design wins to improve your design without focusing on certain
      patterns and principles. These wins only take a few minutes and will
      improve your software design.
prices:
  - name: basic
    # Update pricing here
    price: $229
    # heading: Everything you need to become a software design expert
    heading: $279 from Sep 12
    features:
      - text: "Full access to the main course content (10+ hours of material)"
      - text: "Exercises and quizzes"
      - text: "Private student community on Discord"
      - text: "Lifetime Access"
      - text: "Certificate of Completion"
    installmentsLink: "https://academy.arjancodes.com/offers/D2gVHHzr"
    buyLink: "https://academy.arjancodes.com/offers/HDnqgpLY"
  - name: complete
    # Update pricing here
    price: $299
    # heading: Take your software design skills to the next level
    heading: $349 from Sep 12
    features:
      - text: "Everything in BASIC, plus:"
      - text: >-
          Mastering the Domain (~1 hour)
        isNew: true
      - text: Building an API from scratch (~2 hours)
      - text: "Quick wins to improve your software design (15 videos)"
    installmentsLink: "https://academy.arjancodes.com/offers/qkHoAg8L"
    buyLink: "https://academy.arjancodes.com/offers/M3MAXGLY"
    mostPopular: true
  - name: professional
    # Update pricing here
    price: $699
    # heading: "A premium, personalized course experience"
    heading: $899 from Sep 12
    features:
      - text: "Everything in COMPLETE, plus:"
      - text: "A custom video delivered by Arjan with an in-depth review of your code as well as tips and general feedback."
    installmentsLink: "https://academy.arjancodes.com/offers/2T9L2TK2"
    buyLink: "https://academy.arjancodes.com/offers/eNxSGwL4"
suggestedCourses:
  - title: The Architect Designer Mindset
    image: /images/courses/tsam.webp
    href: /courses/tsam
  - title: Next-Level Python
    image: /images/courses/nlp.webp
    href: /courses/nlp
---
