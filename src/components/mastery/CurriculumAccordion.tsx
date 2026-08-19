import Accordion from "@/components/ui/accordion/Accordion";

type Phase = {
  title: string;
  subtitle: string;
  intro: string;
  modules: {
    title: string;
    description: string;
    topics: string[];
  }[];
};

type Props = {
  curriculum: Phase[];
};

const CurriculumAccordion = (props: Props) => {
  const { curriculum } = props;

  const items = curriculum.map((phase, index) => ({
    title: (
      <span class="flex flex-col gap-1">
        <span class="text-primary text-xs font-bold tracking-[0.18em] uppercase">
          Level {String(index + 1).padStart(2, "0")}
        </span>
        <span>{phase.title}</span>
        <span class="text-muted-foreground text-sm font-normal sm:text-base">
          {phase.subtitle}
        </span>
      </span>
    ),
    content: (
      <span class="block px-4 pt-2 pb-6">
        <span class="text-muted-foreground block text-sm sm:text-base">
          {phase.intro}
        </span>
        <span class="mt-6 block space-y-6 sm:mt-8 sm:space-y-8">
          {phase.modules.map((module, index) => (
            <span class="block">
              <span class="flex items-baseline gap-3">
                <span class="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  0{index + 1}
                </span>
                <span class="text-foreground text-base font-semibold sm:text-lg">
                  {module.title}
                </span>
              </span>
              <span class="text-muted-foreground mt-1 block text-sm sm:text-base">
                {module.description}
              </span>
              <span class="mt-3 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
                {module.topics.map((topic) => (
                  <span class="text-muted-foreground flex items-start gap-2.5 text-sm sm:text-base">
                    <span class="mt-2 size-1 shrink-0 rounded-full bg-emerald-600/60 dark:bg-emerald-400/60" />
                    <span>{topic}</span>
                  </span>
                ))}
              </span>
            </span>
          ))}
        </span>
      </span>
    ),
  }));

  return <Accordion items={items} />;
};

export default CurriculumAccordion;
