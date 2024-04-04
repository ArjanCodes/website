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
            Python, you'll have no problem following the material. And know that
            if you're running into any issues, I'll be there to help you, as
            well as the other students in the community.
          </p>
        </div>
      ),
    },
    {
      title: "Can I get the course for my whole team/company?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            The short answer is "yes!". You can visit the{" "}
            <span class="font-bold text-secondary-dark">
              <a href="https://academy.arjancodes.com/sas">
                Teams package offers here
              </a>
            </span>
            to know more.
          </p>
        </div>
      ),
    },
    {
      title: "Can I upgrade to COMPLETE or PROFESSIONAL later?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            Yes, you can! 😊 You'll find links to higher packages in the course
            platform. You can upgrade at any time. The upgrade price is the
            difference between the packages + a processing fee.
          </p>
        </div>
      ),
    },
    {
      title:
        "Is the course regularly updated and do I get access to the updates?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            I regularly update the course so it includes the latest insights.
            When you&nbsp;purchase the course you&rsquo;ll have access to any
            future updates to the material, at no charge.
          </p>
        </div>
      ),
    },
    {
      title: "How does the code review in the PROFESSIONAL version work?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            The PROFESSIONAL version of the course is a great option as the code
            review nicely rounds out the course. Whereas the standard course
            material is more generally applicable, the code review is going to
            give you specific suggestions for improvements as well as contain my
            personal advice to you of what you should focus on to improve your
            software design skills.
          </p>
          <p>
            When you're ready (there's no time restriction), send me the code
            you'd like me to take a look at, preferably via access to a Git
            repository. Also, you can provide more specific instructions about
            where you're struggling, or if you have specific questions you'd
            like me to cover, so I can address that in the review.
          </p>
          <p>
            In terms of the amount of code I can look at and the depth of the
            review, expect something that would take me around 1-2 hours of
            work. I'll deliver the code review as a video recording where I talk
            you through the things that caught my attention in your code and
            give you my personal advice. Any code you share with me is obviously
            confidential.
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
      title: "How long does it take to complete this course?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            It is difficult to give an accurate estimate of the time needed for
            a learner to complete this course. This really depends on the
            learner and their pace.
          </p>
          <p>
            But to give you an idea, to go through The Software Designer
            Mindset, you would need at least 15 hours (12 hours of video content
            and at least 3 hours for the quizzes, examples, and exercises).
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
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;
