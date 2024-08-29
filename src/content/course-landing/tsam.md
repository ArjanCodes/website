---
metadata:
  title: The Software Architect Mindset
  description: >-
    The Software Architect Mindset is a course that teaches you all about
    software architecture and shows you practical tips for building software
    products that are ready to operate at scale.
pageData:
  title: Build software that scales beautifully
  description: >-
    Learn the mindset that will allow you to effortlessly build and maintain
    scalable software systems. Become a software architect.
  imageUrl: /images/landing/tsam-hero.png
  imageAlt: The Software Architect Mindset
  primaryLink: "#offers"
  secondaryLink: /teams
curriculum:
  - title: Introduction
    package:
      - basic
    sections:
      - title: Course Introduction
        content: >-
          Overview of what you'll learn during the course, what the overall
          scope of the course is, how the course is structured, where to find
          the relevant information, how you can best progress through the
          learning material, and other practical things.
      - title: "COSI: A framework for understanding Software Architecture"
        content: >-
          Introduces what software architecture is, how it differs from software
          design, and on what level you most likely will do architectural work.
          I cover a framework to help you better understand software
          architecture.
      - title: "Introduction to the main case study: Leadspotr"
        content: >-
          Explanation of what the platform is about and a demo of what it can
          do. This will be the main platform you'll be working on during the
          course.
      - title: "BONUS: COSI analysis example"
        content: >-
          In this bonus lesson, I show you how to fill in the COSI worksheet, by
          using LinkedIn as a case study.
  - title: Architectural Patterns and Design
    package:
      - basic
    sections:
      - title: Architectural design considerations
        content: >-
          I cover general design questions such as when to choose a monolith
          architecture over microservices and vice versa. I also cover the
          tradeoffs of using frameworks and libraries versus PaaS solutions that
          handle deployment for you and provide an interface or API.
      - title: Hexagonal Architecture (port & adapters)
        content: >-
          I cover the hexagonal architecture and similar architectures such as
          the Onion Architecture and Clean Architecture.
      - title: Event-driven architecture
        content: >-
          An introduction to the event-driven architecture with a code example.
          Later in the course, I'll show how this actually works in the cloud.
      - title: Pipeline architecture
        content: >-
          This lesson covers the pipeline architecture, including a code
          example, and in what cases this architecture works really well.
      - title: Multi-tier architectures including GUI architectures
        content: >-
          I cover different GUI architectures with code examples and also show
          how this relates to typical frontend-backend setups.
  - title: Cloud Systems
    package:
      - basic
    sections:
      - title: Cloud Basics
        content: >-
          Introduction to what cloud systems are, a high-level overview of the
          main concepts involved such as serverless, networking, scalability
          etc. Intro about networking basics and cloud basics.
      - title: Architectural Patterns and the Cloud
        content: >-
          Walkthrough of what kind of architectural patterns cloud providers
          offer out-of-the-box and examples of how to use them (shown with
          Google Cloud). Differences between AWS, Azure, Google Cloud.
      - title: Leadspotr in the cloud
        content: An overview of how we are running Leadspotr in Google Cloud.
      - title: Leadspotr code walkthrough
        content: >-
          A deeper dive into the Leadspotr code: packages and frameworks used
          for the frontend and backend, overview of the deployment, and some
          ideas for projects you could work on to expand the tool
  - title: DevOps and Continuous Delivery
    package:
      - basic
    sections:
      - title: Introduction to DevOps and the Twelve-Factor App
        content: >-
          This lesson gives an overview of what DevOps is and introduces the
          twelve-factor app representing the most important elements of managing
          a complex software application as a team.
      - title: Containerization
        content: >-
          I cover the basics of Docker, how it integrates with the cloud, and
          how to make sure you have minimal discrepancies between locally run
          code and code that runs in the cloud.
      - title: Continuous Integration and Continuous Deployment (CI/CD)
        content: >-
          I cover continuous integration and deployment and show you how to set
          up a simple CI/CD workflow using GitHub Actions. I'll talk about Git
          branching strategies as well.
  - title: Security and Reliability
    package:
      - basic
    sections:
      - title: Authenticating your users
        content: >-
          Best practices for creating simple but secure authentication flows
          using either email/password, federated login, magic links, passkeys!
          Pros and cons of the different authentication flows. Pros and cons of
          the different authentication flows.
      - title: Authorization
        content: "Things you need to do to manage access to resources, including RBAC."
      - title: Data Protection and Privacy
        content: >-
          Best practices for making sure data is protected and you only store
          what is necessary. I also cover some of the common things you'll need
          to deal with to be compliant with privacy law.
  - title: Wrap-up
    package:
      - basic
    description: Course wrap-up and final thoughts
  - title: "Scalability, Performance, and Cost"
    package:
      - complete
      - professional
    sections:
      - title: Monitoring and Observability
        content: >-
          Any complex software system needs mechanisms to monitor the health of
          a system and being able to gain insight into the various areas of the
          system so that you can detect and act on problems. Without monitoring,
          you don't know where the bottlenecks in your system are.
      - title: Performance optimization
        content: >-
          Mechanisms that are available in cloud providers to create scalable
          systems. Things to keep in mind when deciding to use which type of
          scaleable resource. This lesson helps you understand where you'll most
          probably find bottlenecks in your system and things you can check to
          find them.
      - title: Cost optimization
        content: >-
          Depending on the stage your application is in, there are things you
          can do to reduce the cost of using cloud resources. This lesson
          contains some tips and things to be aware of.
  - title: Additional case studies
    package:
      - complete
      - professional
    sections:
      - title: "Case Study: Learning Platform"
        content: >-
          This case study explores an architecture built with Kubernetes,
          allowing for maximum control over which cloud resources are being
          used. The application is a complex learning platform aimed at higher
          education that allows for custom code ran by the customers in a
          sandbox server, as well as a database playground, and a fully
          customizable automation framework.
      - title: "Case Study: ArjanCodes"
        content: >-
          In this case study, I explore a minimalist architecture that is used
          to run the ArjanCodes business. The system is a combination of
          webhooks called by external APIs, cloud functions (lambda functions)
          that handle invoicing and refunds, in combination with cloud-based
          CRON jobs to update the latest video URLs.
      - title: "BONUS Case Study: Learntail"
        content: >-
          Overview of the setup of Learntail in the cloud. Learntail is a
          web-based tool that uses AI to automatically generate quizzes from
          text, websites and YouTube videos.
testimonials:
  - name: Anonymous student
    description: >-
      I liked the examples supplied to the concepts. I also liked how you
      approach the concepts from a practical but also theoretical perspective
      and always viewing pros and cons.
  - name: Anonymous student
    description: >-
      I liked the way you show off and present concepts making them look 'easy
      to understand'. I have been able to strengthen and expand my knowledge.
  - name: David
    title: A recent graduate
    description: >-
      I've recently purchased the 'Software Architect Mindset [Early Bird]'
      course, and I must say, it's been an incredible experience diving into the
      content. I've found it immensely beneficial and am eager to explore more
      of what you offer.
prices:
  - name: basic
    price: $449
    heading: Everything you need to become a Software Architecture expert
    features:
      - text: "In-depth video lessons (almost 7 hours of material)"
      - text: "PDF downloads"
      - text: "Quizzes"
      - text: "Exercises"
      - text: "Custom-built case study platform \U0001F92F"
      - text: "Lifetime Access"
      - text: "Certificate of Completion"
    installmentsLink: "https://academy.arjancodes.com/offers/aYpZsrEA"
    buyLink: "https://academy.arjancodes.com/offers/ocfJmSiu"
  - name: complete
    price: $599
    heading: Take your software architecture skills to the next level
    features:
      - text: "Everything in BASIC, plus over 5 hours of extra video material:"
      - text: "Access to the module: Scalability, Performance and Cost"
      - text: "2 extra case studies"
      - text: "Q&A session recordings"
      - text: "More quizzes"
      - text: "BONUS lesson: my past architectural mistakes and how to avoid them"
    installmentsLink: "https://academy.arjancodes.com/offers/E6xsA2fB"
    buyLink: "https://academy.arjancodes.com/offers/5t25xa7y"
    mostPopular: true
  - name: professional
    price: $1199
    heading: "A premium, personalized course experience"
    features:
      - text: "Everything in COMPLETE, plus:"
      - text: "A custom video delivered by Arjan with an in-depth review of your code
        and architectural setup as well as tips and general feedback."
    installmentsLink: "https://academy.arjancodes.com/offers/JN4TFuHq"
    buyLink: "https://academy.arjancodes.com/offers/Xn22Z2Sz"
suggestedCourses:
  - title: The Software Designer Mindset
    image: /images/courses/tsdm.webp
    href: /courses/tsdm
  - title: Next-Level Python
    image: /images/courses/nlp.webp
    href: /courses/nlp
---
