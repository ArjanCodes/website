import Accordion from "../../../../components/Accordion";

const CurriculumAccordion = () => {
  const items = [
    {
      title: "1. Mastering The Tools",
      content: (
        <ul class="list-inside list-none space-y-2 px-4 pb-4 text-base text-primary-light">
          <li>
            <b>Setting Up Your Development Environment</b>: Learn how to set up
            your development environment for success (this is more important
            than you think): which plugins/extensions to use and what settings
            to change to make your life easier.
          </li>
          <li>
            <b>Types And Type Hints</b>: Knowing what types and type hints are
            and how they work in Python is really important. In this lesson, I
            dive into the details of type systems, how things work in Python,
            and show you best practices so you get the most out of using type
            hints.
          </li>
          <li>
            <b>Data Structures</b>: A core piece of software design is using
            data structures correctly. Each data structure has its own pros and
            cons. Knowing about these is going to help you take better decisions
            about which data structure to use and when.
          </li>
          <li>
            <b>Classes And Data Classes</b>: Though this is not a complete
            introduction to object-oriented programming, I talk about classes
            and data classes in detail in this lesson and how they fit into
            software design.
          </li>
          <li>
            <b>The Mighty Function</b>: This lesson is a deep dive into
            functions: what they are, more advanced things you can do with them
            and when to use functions as opposed to classes in your design.
          </li>
          <li>
            <b>Inheritance, ABCs And Protocols</b>: In the final lesson of this
            module, you learn about abstraction, which is a core element of
            software design. I cover the various ways in which you can achieve
            abstraction in Python to help you choose the best option for your
            design.
          </li>
        </ul>
      ),
    },
    {
      title: "2. The 7 Principles Of Modern Software Design",
      content: (
        <div class="space-y-2 px-4 pb-4 text-base text-primary-light">
          <p>
            The second part of the course presents the 7 Principles Of Modern
            Software Design. It takes many of the existing design principles and
            adapts them to the needs of the modern software designer. It goes
            way beyond object-oriented design by teaching you generic principles
            that apply to any programming language and paradigm, whether that's
            object-oriented, purely procedural, or functional.
          </p>
          <p>In this module, I'll cover:</p>

          <ul class="list-inside list-disc space-y-1">
            <li>
              <b>Favor Composition Over Inheritance</b>: Learn how to approach
              inheritance in code and use it in a balanced way by looking at
              several code examples.
            </li>
            <li>
              <b>High Cohesion</b>: Various techniques for making sure that the
              code you write has clear responsibilities.
            </li>
            <li>
              <b>Low Coupling</b>: Learn how to reduce coupling between
              different areas of your application so that your code is easier to
              maintain in the future.
            </li>
            <li>
              <b>Start With The Data</b>: What role does data play in the design
              process? When should we think about data and data structures in
              software design? And what is a practical process for modeling the
              data structures in your software?
            </li>
            <li>
              <b>Depend On Abstractions</b>: Abstractions such as ABCs and
              Protocols help reduce dependencies. In this lesson, I show you how
              to use these abstractions effectively.
            </li>
            <li>
              <b>Separate Creation From Use</b>: You learn different ways of
              creating objects in a software system, and how to have better
              control as a software developer over how and when objects are
              being created.
            </li>
            <li>
              <b>Keep Things Simple</b>: As a software developer, how do you
              keep things simple? I talk about different ways to make sure your
              code stays simple, even if the application itself is complex.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "3. Being A Responsible Developer",
      content: (
        <ul class="list-inside list-none space-y-2 px-4 pb-4 text-base text-primary-light">
          <li>
            <b>Mixins</b>: You learn what Mixins are, why you need to be very
            careful with them, and what the much better alternatives are.
          </li>
          <li>
            <b>Dealing With Errors</b>: Any application has to properly deal
            with errors. Here you learn how error handling works in Python, what
            the different possibilities are as well as some of the more advanced
            error handling mechanisms such as context managers.
          </li>
          <li>
            <b>Setting Up A Complex Software Project</b>: Learn about files,
            folders, modules, packages, absolute and relative imports. Learn how
            to structure your code properly, and what should generally be in a
            code repository.
          </li>
        </ul>
      ),
    },
    {
      title: "4. Developing An API [COMPLETE/PROFESSIONAL package only]",
      content: (
        <div class="space-y-2 px-4 pb-4 text-base text-primary-light">
          <p>
            This module truly takes the course to the next level, offering an
            in-depth, practical case study where I teach you how to build an API
            from scratch in Python.
          </p>
          <p>
            I'll go through the entire process with you covering every aspect:
          </p>

          <ul class="list-inside list-disc space-y-1">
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
              <b>Using AI Sparring (NEWLY ADDED!)</b>: Learn how to effectively
              use AI tools such as ChatGPT by asking 4 types of questions that
              help you design great software.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "5. Design Wins [COMPLETE/PROFESSIONAL package only]",
      content: (
        <ul class="list-inside list-none space-y-2 px-4 pb-4 text-base text-primary-light">
          <li>
            This is a fun series of 15 videos. Each question highlights one
            simple thing you can do to improve your software's design that takes
            only a few minutes: from avoiding type abuse and writing symmetrical
            code to avoiding redundancy and using protocol segregation.
          </li>
        </ul>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default CurriculumAccordion;
