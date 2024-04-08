import Accordion from "../../../../components/Accordion";

const FAQAccordion = () => {
  const items = [
    {
      title: "What are the payment terms and options?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            After you have received the invoice, you have a 30-day payment term.
            There are several payment options, including credit card and bank
            transfer.
          </p>
        </div>
      ),
    },
    {
      title: "What is the invoicing process?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            After you click on "Request a quote" for the package you're
            interested in, you'll need to supply a few details such as your
            company information and the size of the team you'd like to enrol
            into the program.
          </p>
          <p>
            After you submit this information, you'll receive a custom quote
            from us within 2 working days. You can accept the quote online,
            after which you'll receive an invoice and your team members will
            have access to the program immediately.
          </p>
        </div>
      ),
    },
    {
      title: "Can you add a reference number to the invoice?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            Absolutely. When we reach out to you with a quote, you'll be able to
            add your internal reference number to the final invoice before we
            send it to you.
          </p>
        </div>
      ),
    },
    {
      title: "What if I still have questions?",
      content: (
        <div class="space-y-2 px-4 pb-4">
          <p>
            I'm excited for your team to take the next step. If you need any
            help along the way, feel free to send us an email at{" "}
            <a
              href="mailto:business@arjancodes.com"
              class="text-secondary-dark hover:brightness-110"
            >
              business@arjancodes.com
            </a>
            .
          </p>
        </div>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;
