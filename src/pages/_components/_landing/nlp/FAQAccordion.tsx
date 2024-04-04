import Accordion from "../../../../components/Accordion";

const FAQAccordion = () => {
  const items = [
    {
      title: "Do I need to know how to code before I start?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            The course assumes basic knowledge about programming in Python. If
            you have no experience whatsoever with programming, this course is
            not for you. If you've used variables, functions, program logic like
            if-statements and loops, and know how to write a simple class in
            Python, you'll have no problem following the material.
          </p>
        </div>
      ),
    },
    {
      title: "Do the videos have subtitles?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            Yes, all videos in the course have English subtitles. We are
            currently looking into adding subtitles in other languages as well,
            but we can't give a definitive timeline for that yet.
          </p>
        </div>
      ),
    },
    {
      title: "Is this the same course that's available on Skillshare?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            Yes, this course is also available on Skillshare. However,
            the&nbsp;version of the course hosted on my website contains
            additional exercises and quizzes that are not available on the
            Skillshare platform. Plus, when you purchase&nbsp;the course here,
            you get a certificate of completion that you can share with your
            network (on LinkedIn and other social media).
          </p>
        </div>
      ),
    },
    {
      title: "I don't have a credit card. Is there another way for me to pay?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            If you don't have access to a credit card, send an email to{" "}
            <span class="text-secondary-dark">
              <a href="mailto:support@arjancodes.com">support@arjancodes.com</a>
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
            But to give you an idea, doing this course will take you around 3
            hours (1.5 hours of video content and 1.5 hours for the exercises
            and quizzes).
          </p>
        </div>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;
