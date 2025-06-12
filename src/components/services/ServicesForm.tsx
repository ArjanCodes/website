import { createSignal, onMount, Show } from "solid-js";
import { showErrorToast } from "@/utils/toast";

const ServicesForm = () => {
  const [isSubmitting, setIsSubmitting] = createSignal(false);

  const handleSubmit = async (event: Event) => {
    event.preventDefault();

    setIsSubmitting(true);

    const formData = new FormData(event.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    if (
      !data.name ||
      !data.email ||
      !data.company_name ||
      !data.location ||
      !data.team_size ||
      !data.tech_stack ||
      !data.technical_challenges ||
      !data.urgency
    ) {
      showErrorToast("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8080", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        keepalive: true,
      });

      if (!response.ok)
        throw new Error("Something went wrong. Please try again.");

      if (typeof window !== "undefined") {
        window.location.href = "/technical-partner/thank-you";
      }
    } catch (error) {
      showErrorToast("Something went wrong. Please try again.");
    } finally {
      (event.target as HTMLFormElement).reset();
      setIsSubmitting(false);
    }
  };
  return (
    <form
      id="services-form"
      class="space-y-6"
      onSubmit={handleSubmit}
      data-astro-reload
    >
      <div>
        <label
          for="name"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          1. What's your name? *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your answer"
          required
          class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        />
      </div>

      <div>
        <label
          for="email"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          2. What's your email address? *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="name@example.com"
          required
          class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        />
      </div>

      <div>
        <label
          for="company_name"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          3. What's your company name? *
        </label>
        <input
          id="company_name"
          name="company_name"
          type="text"
          placeholder="Enter your answer"
          required
          class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        />
      </div>

      <div>
        <label
          for="company_website"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          4. What's your company's website?
        </label>
        <input
          id="company_website"
          name="company_website"
          type="url"
          placeholder="Please enter a URL"
          class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        />
      </div>

      <div>
        <label
          for="location"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          5. Where are you based? *
        </label>
        <input
          id="location"
          name="location"
          type="text"
          placeholder="Enter your answer"
          required
          class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        />
      </div>

      <div>
        <label
          for="team_size"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          6. What's the size of your team? *
        </label>
        <select
          id="team_size"
          name="team_size"
          required
          class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        >
          <option value="">Choose an option</option>
          <option value="1-5">1-5</option>
          <option value="6-15">6-15</option>
          <option value="16-50">16-50</option>
          <option value="51-200">51-200</option>
          <option value="200+">200+</option>
        </select>
      </div>

      <div>
        <label
          for="tech_stack"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          7. Briefly describe your current tech stack. *
        </label>
        <input
          id="tech_stack"
          name="tech_stack"
          type="text"
          placeholder="Enter your answer"
          required
          class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        />
        <p class="mb-2 text-sm text-gray-600">
          For example: Python, React, Terraform, AWS, Django, etc.
        </p>
      </div>

      <div>
        <label
          for="technical_challenges"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          8. What are the biggest technical challenges you're facing? *
        </label>
        <p class="mb-2 text-sm text-gray-600">
          For example: improving technical debt, reducing cloud costs, improving
          processes, modernizing infrastructure, etc.
        </p>
        <textarea
          id="technical_challenges"
          name="technical_challenges"
          rows="4"
          placeholder="Enter your answer"
          required
          class="border-primary/55 bg-background text-foreground focus:ring-primary resize-vertical w-full rounded-md border px-4 py-3 text-base focus:ring-2 focus:outline-none"
        ></textarea>
      </div>

      <div>
        <label
          for="urgency"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          9. How urgent is this for you? *
        </label>
        <select
          id="urgency"
          name="urgency"
          required
          class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        >
          <option value="">Choose an option</option>
          <option value="Just exploring options">Just exploring options</option>
          <option value="Would like to start in 1-2 months">
            Would like to start in 1-2 months
          </option>
          <option value="We need help ASAP">We need help ASAP</option>
        </select>
      </div>

      <div>
        <label
          for="previous_solution_attempts"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          10. Have you tried solving this internally or with outside help?
        </label>
        <textarea
          id="previous_solution_attempts"
          name="previous_solution_attempts"
          rows="4"
          placeholder="Enter your answer"
          class="border-primary/55 bg-background text-foreground focus:ring-primary resize-vertical w-full rounded-md border px-4 py-3 text-base focus:ring-2 focus:outline-none"
        ></textarea>
      </div>

      <div>
        <label
          for="success_criteria"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          11. What would a successful collaboration look like for you? What
          would you be hoping for?
        </label>
        <textarea
          id="success_criteria"
          name="success_criteria"
          rows="4"
          placeholder="Enter your answer"
          class="border-primary/55 bg-background text-foreground focus:ring-primary resize-vertical w-full rounded-md border px-4 py-3 text-base focus:ring-2 focus:outline-none"
        ></textarea>
      </div>

      <div>
        <label
          for="additional_info"
          class="text-foreground mb-2 block text-sm font-medium"
        >
          12. Anything else you'd like us to know?
        </label>
        <textarea
          id="additional_info"
          name="additional_info"
          rows="4"
          placeholder="Enter your answer"
          class="border-primary/55 bg-background text-foreground focus:ring-primary resize-vertical w-full rounded-md border px-4 py-3 text-base focus:ring-2 focus:outline-none"
        >
          {" "}
        </textarea>
      </div>

      <button
        type="submit"
        class="bg-primary text-primary-foreground inline-flex w-full items-center justify-center rounded-md px-6 py-3 font-semibold whitespace-nowrap uppercase transition-colors hover:brightness-110 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 md:w-fit"
        disabled={isSubmitting()}
      >
        <Show when={isSubmitting()}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="mr-2 size-5 animate-spin"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </Show>
        Submit
      </button>
    </form>
  );
};

export default ServicesForm;
