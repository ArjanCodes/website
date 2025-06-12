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
    if (!data.name || !data.email || !data.company_name) {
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
        window.location.href = "/services/thank-you";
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
      {/* Personal Information */}
      <div class="space-y-4">
        <h3 class="text-foreground text-lg font-semibold">
          Personal Information
        </h3>

        <div>
          <label
            for="name"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            required
            class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
          />
        </div>

        <div>
          <label
            for="email"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="john@doe.com"
            required
            class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
          />
        </div>

        <div>
          <label
            for="location"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="San Francisco, CA"
            class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
          />
        </div>
      </div>

      {/* Company Information */}
      <div class="space-y-4">
        <h3 class="text-foreground text-lg font-semibold">
          Company Information
        </h3>

        <div>
          <label
            for="company_name"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Company Name *
          </label>
          <input
            id="company_name"
            name="company_name"
            type="text"
            placeholder="Doe Industries"
            required
            class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
          />
        </div>

        <div>
          <label
            for="company_website"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Company Website
          </label>
          <input
            id="company_website"
            name="company_website"
            type="url"
            placeholder="https://doeindustries.com"
            class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
          />
        </div>

        <div>
          <label
            for="team_size"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Team Size
          </label>
          <select
            id="team_size"
            name="team_size"
            class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
          >
            <option value="">Select team size</option>
            <option value="1-4">1-4 employees</option>
            <option value="5-16">5-16 employees</option>
            <option value="17-50">17-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201+">201+ employees</option>
          </select>
        </div>

        <div>
          <label
            for="tech_stack"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Tech Stack
          </label>
          <input
            id="tech_stack"
            name="tech_stack"
            type="text"
            placeholder="Python, React, AWS"
            class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
          />
        </div>
      </div>

      {/* Project Information */}
      <div class="space-y-4">
        <h3 class="text-foreground text-lg font-semibold">Project Details</h3>

        <div>
          <label
            for="technical_challenges"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Technical Challenges
          </label>
          <textarea
            id="technical_challenges"
            name="technical_challenges"
            rows="3"
            placeholder="Scaling our backend services"
            class="border-primary/55 bg-background text-foreground focus:ring-primary resize-vertical w-full rounded-md border px-4 py-3 text-base focus:ring-2 focus:outline-none"
          ></textarea>
        </div>

        <div>
          <label
            for="urgency"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Timeline
          </label>
          <select
            id="urgency"
            name="urgency"
            class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
          >
            <option value="">Select timeline</option>
            <option value="Immediately">Need help immediately</option>
            <option value="Would like to start in 1–2 months">
              Would like to start in 1–2 months
            </option>
            <option value="Would like to start in 3–6 months">
              Would like to start in 3–6 months
            </option>
            <option value="Just exploring options">
              Just exploring options
            </option>
          </select>
        </div>

        <div>
          <label
            for="previous_solution_attempts"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Previous Solution Attempts
          </label>
          <textarea
            id="previous_solution_attempts"
            name="previous_solution_attempts"
            rows="3"
            placeholder="Tried hiring a freelancer but didn't work out"
            class="border-primary/55 bg-background text-foreground focus:ring-primary resize-vertical w-full rounded-md border px-4 py-3 text-base focus:ring-2 focus:outline-none"
          ></textarea>
        </div>

        <div>
          <label
            for="success_criteria"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Success Criteria
          </label>
          <textarea
            id="success_criteria"
            name="success_criteria"
            rows="3"
            placeholder="Improved system performance and reduced downtime"
            class="border-primary/55 bg-background text-foreground focus:ring-primary resize-vertical w-full rounded-md border px-4 py-3 text-base focus:ring-2 focus:outline-none"
          ></textarea>
        </div>

        <div>
          <label
            for="additional_info"
            class="text-foreground mb-2 block text-sm font-medium"
          >
            Additional Information
          </label>
          <textarea
            id="additional_info"
            name="additional_info"
            rows="3"
            placeholder="We are also looking for long-term support"
            class="border-primary/55 bg-background text-foreground focus:ring-primary resize-vertical w-full rounded-md border px-4 py-3 text-base focus:ring-2 focus:outline-none"
          ></textarea>
        </div>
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
        Submit Application
      </button>
    </form>
  );
};

export default ServicesForm;
