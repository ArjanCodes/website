import Accordion from "../../../../components/Accordion";

const FAQAccordion = () => {
  const items = [
    {
      title:
        "What's the difference between this course and The Software Designer Mindset?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            The Software Designer Mindset focuses on writing clean code, so it
            dives into design principles and best practices to write code that's
            easy to maintain and extend.
          </p>
          <p>
            The Software Architect Mindset doesn't talk as much about code but
            focuses on <b>systems</b>: different types of architectures such as
            microservices, client-server or pipelines, and how to create cloud
            applications that are scalable, secure, and cost-optimal for the
            stage your application is in.
          </p>
        </div>
      ),
    },
    {
      title: "I'm a senior developer, is this course for me?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            This course is definitely for you if you're a newly appointed senior
            developer. You will get tons of practice through the use cases, the
            exercises and the quizzes.
          </p>
          <p>
            If you have been a senior developer for a long time and you've had a
            lot of practice in Software Architecture, then this course might not
            be beneficial for you as you'll already know the majority of the
            subjects covered in the course.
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
      title: "What is the expected workload for this course?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            This depends on the time each student takes to go through the
            material but it should take between half a day to one day per week
            if you spread out the course over time.
          </p>
          <p>
            The overall study load of the COMPLETE version is around ~ 40hrs.
          </p>
        </div>
      ),
    },
    {
      title: 'What does "3 monthly payments" mean?',
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            This means that instead of paying for the course all at once, you
            can spread the costs over 3 months. You'll get access to the course
            immediately, just like with the single payment, except that we'll
            charge your credit card for 3 separate payments, spread over 3
            months. If one of the charges fails, the payment system will
            automatically retry the payment a day later. If payment still fails
            after 3 retries, you'll lose access to the course material.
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
            But to give you an idea, to go through The Software Architect
            Mindset, the learner would need at least 30-40 hours (12 hours of
            video content and at least 3 hours for the quizzes, examples, and
            exercises, plus exploring the use case and using it to develop their
            own product).
          </p>
        </div>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;
