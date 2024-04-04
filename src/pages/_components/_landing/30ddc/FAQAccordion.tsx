import Accordion from "../../../../components/Accordion";

const FAQAccordion = () => {
  const items = [
    {
      title:
        "What's the difference between The Software Designer Mindset and the 30-Day Design Challenge? ",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            The{" "}
            <strong>
              <a href="/designer">Software Designer Mindset</a>
            </strong>{" "}
            program is more <strong>in-depth</strong> and will teach you{" "}
            <strong>everything you need to know about software design</strong>.
          </p>
          <p>
            But if you're looking for a <strong>more practical approach</strong>{" "}
            with tons of challenges that you can do in a shorter time, the
            30-Day Design Challenge is for you.
          </p>
          <p>
            Of course,{" "}
            <strong>
              you can start with the 30-Day Design Challenge and dive deeper
              into software design with the Software Designer Mindset
            </strong>
            , or vice versa.
          </p>
          <p>
            If you've followed the Software Designer Mindset and would like to
            get more practice, the 30-Day Design Challenge is a great fit too.
          </p>
        </div>
      ),
    },

    {
      title: "Can I upgrade to the Standard or Premium package later?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>Yes, you can! 😉</p>
          <p>
            You'll find links to higher packages in the course platform. You can
            upgrade at any time. The upgrade price is the difference between the
            packages + a processing fee.
          </p>
        </div>
      ),
    },
    {
      title: "Do I need to know how to code before I start?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            The course assumes basic knowledge about programming in Python. If
            you have no experience whatsoever with programming, this course is
            not for you.
          </p>
          <p>
            If you've used variables, functions, program logic like
            if-statements and loops, and know how to write a simple class in
            Python, you'll have no problem following the challenges.
          </p>
        </div>
      ),
    },
    {
      title: "I don't have a credit card. Is there another way for me to pay?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            If you don't have access to a credit card, send an email to
            <span class="text-secondary-dark">
              <a href="mailto:support@arjancodes.com">
                {" "}
                support@arjancodes.com
              </a>
            </span>
            . You can then pay via iDEAL, SEPA, Apple Pay or Google Pay.
          </p>
        </div>
      ),
    },
    {
      title: "What if I still have questions?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            I'm excited for you to take the next step in your career and I'd be
            honoured to be part of your journey. If you need help along the way,
            feel free to send me an email via{" "}
            <span class="text-secondary-dark">
              <a href="mailto:support@arjancodes.com">support@arjancodes.com</a>
            </span>
            .
          </p>
        </div>
      ),
    },

    {
      title: "How long does it take to complete this course?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            It is difficult to give an accurate estimate of the time needed for
            a learner to complete this course. This really depends on the
            learner and their pace.
          </p>
          <p>
            But to give you an idea, for the 30-Day Design Challenge, each
            challenge can take between 30 minutes and an hour. This is of course
            depending on your level and your problem-solving skills.
          </p>
        </div>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;
