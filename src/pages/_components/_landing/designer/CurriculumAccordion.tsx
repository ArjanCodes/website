import Accordion from "../../../../components/Accordion";

const CurriculumAccordion = () => {
  const items = [
    {
      title: "1. Mastering The Tools",
      content: (
        <ul class="list-inside list-disc space-y-2 px-4 pb-4 text-base text-primary-dark">
          <li>
            <b>Type Hints</b>: You'll learn how important data types are for
            handling data efficiently and understanding your code better. By
            exploring numerical types, text types, and limited state types,
            you'll see how they help you avoid performance issues, prevent
            precision errors, and make your code more readable and less prone to
            mistakes.
          </li>
          <li>
            <b>Data Structures</b>: Explore core data structures like lists,
            dictionaries, tuples, and sets, discussing their strengths,
            weaknesses, and best use cases for efficient software design.
            Additionally, you'll learn about key concepts such as mutability,
            order, and uniqueness.
          </li>
          <li>
            <b>Classes And Data Classes</b>: Explore Python classes, focusing on
            both data-focused and behavior-focused types, and their role as
            blueprints for creating objects. You'll also cover advanced features
            of data classes, alternative packages like Pydantic and attrs,
            memory optimization techniques, and the importance of encapsulation
            using underscores.
          </li>
          <li>
            <b>The Mighty Function</b>: You'll learn to appreciate the
            simplicity of functions over classes and explore key functional
            programming concepts like pure functions, higher-order functions,
            and partial function application to write more readable and
            maintainable code.
          </li>
          <li>
            <b>Inheritance And Abstractions</b>: Understand inheritance, a core
            concept in object-oriented programming where a class inherits
            properties and methods from another, offering benefits like code
            reusability and flexibility, but also potential complexity. You'll
            also learn how abstract base classes (ABCs) enforce method
            implementation and how protocols allow objects to conform to an
            interface without explicit inheritance, helping you write more
            modular and maintainable code.
          </li>
          <li>
            <b>Mixins</b>: Explore mixins, a pattern that uses multiple
            inheritance to inject behaviors into a class, offering horizontal
            class extension unlike traditional inheritance. Through practical
            examples like an employee management system, you'll see how mixins
            combine functionalities, while also addressing complexities such as
            order-dependent behavior, conflicts with instance variables, and
            challenges with typing systems.
          </li>
        </ul>
      ),
    },
    {
      title: "2. The 7 Principles Of Modern Software Design",
      content: (
        <div class="space-y-2 px-4 pb-4 text-base text-primary-dark">
          <p>
            The second part of the course presents the 7 Principles Of Modern
            Software Design. It takes many of the existing design principles and
            adapts them to the needs of the modern software designer. It goes
            way beyond object-oriented design by teaching you generic principles
            that apply to any programming language and paradigm, whether that's
            object-oriented, purely procedural, or functional.
          </p>
          <p>In this module, I'll cover:</p>

          <ul class="list-inside list-disc space-y-2">
            <li>
              <b>Favor Composition Over Inheritance</b>: Effectively use
              inheritance and composition to create subclasses that extend
              existing classes by adding or overriding methods and properties.
              You'll also learn to avoid common misuse of inheritance, which can
              lead to tightly coupled, complex code.
            </li>
            <li>
              <b>High Cohesion</b>: Improve your code by focusing on cohesion,
              ensuring each part has a single responsibility for easier
              management and clarity. You'll learn about cohesion issues in
              functions and modules, and learn the importance of regular
              refactoring to maintain high cohesion, resulting in cleaner, more
              modular, and easier-to-update code.
            </li>
            <li>
              <b>Low Coupling</b>: Understand coupling—the dependency between
              different parts of code—and how low coupling leads to more
              independent, reusable, and modifiable modules. You'll explore
              various types of coupling and learn the principle of least
              knowledge (the law of Demeter) to strategically manage
              dependencies and design better software.
            </li>
            <li>
              <b>Start With The Data</b>: Improve your code by using inheritance
              and composition effectively, allowing subclasses to extend
              existing classes. You'll learn to avoid the misuse of inheritance,
              which can lead to tightly coupled, complex code, and understand
              how improper use often increases complexity.
            </li>
            <li>
              <b>Depend On Abstractions</b>: Learn key design principles for
              complex software across programming paradigms, focusing on
              abstraction to reduce coupling. Furthermore, you'll explore how to
              decouple code with protocols and abstract base classes, creating
              flexible and maintainable software by prioritizing core principles
              over specific design patterns.
            </li>
            <li>
              <b>Separate Creation From Use</b>: Improve your code's cohesion by
              separating object creation from usage, as combining them can lead
              to tightly coupled and harder-to-manage code. You'll explore
              techniques like the factory design pattern, creator functions, and
              dependency injection to help decouple object creation from usage,
              making your code easier to extend and maintain. Additionally,
              you'll learn about the open-closed principle, understanding that
              while this approach simplifies extending functionality, it can
              sometimes make core modifications more challenging.
            </li>
            <li>
              <b>Keep Things Simple</b>: Focus on writing simpler, more
              effective code by embracing simplicity without losing
              functionality. Think of simplicity as crafting code that's easy
              for you and others to understand, change, and test. You'll learn
              key principles like DRY (Don't Repeat Yourself), KISS (Keep It
              Simple, Stupid), and YAGNI (You Ain't Gonna Need It) to help you
              achieve simplicity.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "3. Writing Complex Software",
      content: (
        <ul class="list-inside list-none space-y-2 px-4 pb-4 text-base text-primary-dark">
          <li>
            <b>Project Scaffolding</b>: Organize your projects effectively by
            establishing a solid structure that supports growth and
            collaboration. Think of proper organization as creating a foundation
            that keeps your code manageable, maintainable, and scalable as your
            project expands. You'll learn how to set up a well-structured
            project, choose the right tools, and avoid common pitfalls, ensuring
            your Python development process stays smooth and controlled.
          </li>
          <li>
            <b>Organizing your code</b>: Proper organization here is key to
            keeping your codebase clear, maintainable, and scalable as your
            project evolves. In this lesson, you'll learn essential definitions,
            best practices, and how to avoid common mistakes, ensuring your code
            remains well-structured from the beginning.
          </li>
          <li>
            <b>Error handling</b>: Managing errors and exceptions is vital in
            building robust software applications, with a key distinction
            between errors, which are critical issues, and exceptions, which can
            often be handled. You'll learn how to effectively use try-except
            blocks, custom error classes, and context managers in Python to
            enhance your code's reliability. You'll also see best practices for
            when, what, and how to raise and manage errors, helping you design
            more resilient software.
          </li>
        </ul>
      ),
    },
    {
      title: "4. Mastering The Domain [COMPLETE/PROFESSIONAL package only]",
      content: (
        <div class="space-y-2 px-4 pb-4 text-base text-primary-dark">
          <p>
            This module elevates your understanding and the importance of domain
            focused design in software development. You'll learn how to approach
            your projects with a deep understanding of the domain, ensuring that
            the solutions you create are not only functional but also aligned
            with the needs of your users or clients.
          </p>
          <p>
            I'll walk you through the entire process, covering every critical
            aspect:
          </p>

          <ul class="list-inside list-disc space-y-2">
            <li>
              <b>What is a Domain?</b>: Understand what a domain is, why it's
              crucial in software development, and how it encompasses business
              logic, data, operations, rules, and terminology specific to a
              field of interest.
            </li>
            <li>
              <b>The Pros of Focusing on the Domain</b>: Learn how focusing on
              the domain ensures that your software aligns with client or user
              needs, leading to more relevant and effective solutions.
            </li>
            <li>
              <b>The Cons of Not Focusing on the Domain</b>: Discover the
              pitfalls of neglecting the domain, such as increased system
              complexity, reduced adaptability, and lower overall software
              quality.
            </li>
            <li>
              <b>Domain Modeling is a Continuous Process</b>: Understand that
              domain modeling isn't a one-time task but an ongoing process that
              evolves with your project, continuously improving the software's
              alignment with business goals and enhancing communication between
              stakeholders and developers.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "5. Developing An API [COMPLETE/PROFESSIONAL package only]",
      content: (
        <div class="space-y-2 px-4 pb-4 text-base text-primary-dark">
          <p>
            This module truly takes the course to the next level, offering an
            in-depth, practical case study where I teach you how to build an API
            from scratch in Python.
          </p>
          <p>
            I'll go through the entire process with you covering every aspect:
          </p>

          <ul class="list-inside list-disc space-y-2">
            <li>
              <b>Modelling The Domain</b>: Why understanding the domain before
              you start developing is important, and how you can quickly create
              a model using dataclasses.
            </li>
            <li>
              <b>Project Scaffolding</b>: Complete scaffolding of an API
              product, learn to quickly set up an API server, integrate with a
              database and design the data structures that you'll need.
            </li>
            <li>
              <b>Architecture</b>: Set up the architecture of the API, and
              structure your code accordingly, applying the principles you've
              learned in the first three modules to make the code future-proof.
            </li>
            <li>
              <b>Building Out The System</b>: Create multiple endpoints,
              implement the basic operations of the API, using a clean
              architecture to nicely separate the different areas of the API.
            </li>
            <li>
              <b>Creating A Testable API</b>: Add unit tests to the API software
              to make the code more robust. Learn how architecture and design
              help make testing your code a lot easier.
            </li>
            <li>
              <b>Using AI Sparring</b>: Learn how to effectively use AI tools
              such as ChatGPT by asking 4 types of questions that help you
              design great software.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "6. Design Wins [COMPLETE/PROFESSIONAL package only]",
      content: (
        <ul class="list-inside list-none space-y-2 px-4 pb-4 text-base text-primary-dark">
          <li>
            Adopt coding practices that prioritize clarity, simplicity, and
            maintainability. Focus on creating well-structured, efficient code
            by following design wins to improve your design without focusing on
            certain patterns and principles. These wins only takes a few minutes
            and will improve your software design.
          </li>
        </ul>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default CurriculumAccordion;
