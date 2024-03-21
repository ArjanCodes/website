import Accordion from "../../../components/Accordion";

const CurriculumAccordion = () => {
  const items = [
    {
      title: "1. Introduction",
      content: (
        <div>
          <ul class="list-inside list-none space-y-2 text-base text-primary-light">
            <li>
              <b>1.1. Course Introduction.</b> Overview of what you'll learn
              during the course, what the overall scope of the course is, how
              the course is structured, where to find the relevant information,
              how you can best progress through the learning material, and other
              practical things.
            </li>
            <li>
              <b>
                1.2. COSI: A framework for understanding Software Architecture.
              </b>
              Introduces what software architecture is, how it differs from
              software design, and on what level you most likely will do
              architectural work. I cover a framework to help you better
              understand software architecture.
            </li>
            <li>
              <b>1.3. Introduction to the main case study: Leadspotr.</b>{" "}
              Explanation of what the platform is about and a demo of what it
              can do. This will be the main platform you'll be working on during
              the course.
            </li>
            <li>
              <b>1.4. BONUS: COSI analysis example.</b> In this bonus lesson, I
              show you how to fill in the COSI worksheet, by using LinkedIn as a
              case study.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "2. Architectural Patterns and Design",
      content: (
        <div>
          <ul class="list-inside list-none space-y-2 text-base text-primary-light">
            <li>
              <b>2.1. Architectural design considerations.</b> I cover general
              design questions such as when to choose a monolith architecture
              over microservices and vice versa. I also cover the tradeoffs of
              using frameworks and libraries versus PaaS solutions that handle
              deployment for you and provide an interface or API.
            </li>
            <li>
              <b>2.2. Hexagonal Architecture (port & adapters).</b>I cover the
              hexagonal architecture and similar architectures such as the Onion
              Architecture and Clean Architecture.
            </li>
            <li>
              <b>2.3. Event-driven architecture.</b> An introduction to the
              event-driven architecture with a code example. Later in the
              course, I'll show how this actually works in the cloud.
            </li>
            <li>
              <b>2.4. Pipeline architecture.</b> This lesson covers the pipeline
              architecture, including a code example, and in what cases this
              architecture works really well.
            </li>
            <li>
              <b>2.5. Multi-tier architectures including GUI architectures.</b>{" "}
              I cover different GUI architectures with code examples and also
              show how this relates to typical frontend-backend setups.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "3. Cloud Systems",
      content: (
        <div>
          <ul class="list-inside list-none space-y-2 text-base text-primary-light">
            <li>
              <b>3.1. Cloud Basics.</b> Introduction to what cloud systems are,
              a high-level overview of the main concepts involved such as
              serverless, networking, scalability etc. Intro about networking
              basics and cloud basics.
            </li>
            <li>
              <b>3.2. Architectural Patterns and the Cloud.</b> Walkthrough of
              what kind of architectural patterns cloud providers offer
              out-of-the-box and examples of how to use them (shown with Google
              Cloud). Differences between AWS, Azure, Google Cloud.
            </li>
            <li>
              <b>3.3. Leadspotr in the cloud.</b> An overview of how we are
              running Leadspotr in Google Cloud.
            </li>
            <li>
              <b>3.4. Leadspotr code walkthrough.</b> A deeper dive into the
              Leadspotr code: packages and frameworks used for the frontend and
              backend, overview of the deployment, and some ideas for projects
              you could work on to expand the tool
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "4. DevOps and Continuous Delivery",
      content: (
        <div>
          <ul class="list-inside list-none space-y-2 text-base text-primary-light">
            <li>
              <b>4.1. Introduction to DevOps and the Twelve-Factor App.</b> This
              lesson gives an overview of what DevOps is and introduces the
              twelve-factor app representing the most important elements of
              managing a complex software application as a team.
            </li>
            <li>
              <b>4.2. Containerization.</b> I cover the basics of Docker, how it
              integrates with the cloud, and how to make sure you have minimal
              discrepancies between locally run code and code that runs in the
              cloud.
            </li>
            <li>
              <b>
                4.3. Continuous Integration and Continuous Deployment (CI/CD)
              </b>
              . I cover continuous integration and deployment and show you how
              to set up a simple CI/CD workflow using GitHub Actions. I'll talk
              about Git branching strategies as well.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "5. Security and Reliability",
      content: (
        <div>
          <ul class="list-inside list-none space-y-2 text-base text-primary-light">
            <li>
              <b>5.1. Authenticating your users.</b> Best practices for creating
              simple but secure authentication flows using either
              email/password, federated login, magic links, passkeys! Pros and
              cons of the different authentication flows. Pros and cons of the
              different authentication flows.
            </li>
            <li>
              <b>5.2. Authorization.</b> Things you need to do to manage access
              to resources, including RBAC.
            </li>
            <li>
              <b>5.3. Data Protection and Privacy. </b>Best practices for making
              sure data is protected and you only store what is necessary. I
              also cover some of the common things you'll need to deal with to
              be compliant with privacy law.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "6. Wrap-up",
      content: "Course wrap-up and final thoughts.",
    },
    {
      title:
        "7. Scalability, Performance, and Cost [COMPLETE/PROFESSIONAL package only]",
      content: (
        <div>
          <ul class="list-inside list-none space-y-2 text-base text-primary-light">
            <li>
              <b>7.1. Monitoring and Observability.</b> Any complex software
              system needs mechanisms to monitor the health of a system and
              being able to gain insight into the various areas of the system so
              that you can detect and act on problems. Without monitoring, you
              don't know where the bottlenecks in your system are.
            </li>
            <li>
              <b>7.2. Performance optimization.</b> Mechanisms that are
              available in cloud providers to create scalable systems. Things to
              keep in mind when deciding to use which type of scaleable
              resource. This lesson helps you understand where you'll most
              probably find bottlenecks in your system and things you can check
              to find them.
            </li>
            <li>
              <b>7.3. Cost optimization.</b> Depending on the stage your
              application is in, there are things you can do to reduce the cost
              of using cloud resources. This lesson contains some tips and
              things to be aware of.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "8. Additional case studies [COMPLETE/PROFESSIONAL package only]",
      content: (
        <div>
          <ul class="list-inside list-none space-y-2 text-base text-primary-light">
            <li>
              <b>8.1. Case Study: Learning Platform.</b> This case study
              explores an architecture built with Kubernetes, allowing for
              maximum control over which cloud resources are being used. The
              application is a complex learning platform aimed at higher
              education that allows for custom code ran by the customers in a
              sandbox server, as well as a database playground, and a fully
              customizable automation framework.
            </li>
            <li>
              <b>8.2. Case Study: ArjanCodes.</b> In this case study, I explore
              a minimalist architecture that is used to run the ArjanCodes
              business. The system is a combination of webhooks called by
              external APIs, cloud functions (lambda functions) that handle
              invoicing and refunds, in combination with cloud-based CRON jobs
              to update the latest video URLs.
            </li>
            <li>
              <b>8.3. BONUS Case Study: Learntail.</b> Overview of the setup of
              Learntail in the cloud. Learntail is a web-based tool that uses AI
              to automatically generate quizzes from text, websites and YouTube
              videos.
            </li>
          </ul>
        </div>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default CurriculumAccordion;
