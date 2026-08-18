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
      <span class="block space-y-8 px-4 pt-2 pb-4">
        <span class="text-foreground block text-sm sm:text-base">
          {phase.intro}
        </span>
        {phase.modules.map((module, index) => (
          <span class="border-primary/30 block space-y-2 border-l-2 pl-4">
            <span class="text-foreground block text-base font-bold sm:text-lg">
              {index + 1}. {module.title}
            </span>
            <span class="text-muted-foreground block text-sm sm:text-base">
              {module.description}
            </span>
            <span class="block space-y-1 pt-1">
              {module.topics.map((topic) => (
                <span class="text-foreground flex items-start gap-2 text-sm sm:text-base">
                  <span class="text-primary shrink-0">•</span>
                  <span>{topic}</span>
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    ),
  }));

  return <Accordion items={items} />;
};

export default CurriculumAccordion;
