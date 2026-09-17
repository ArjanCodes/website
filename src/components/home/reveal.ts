const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: "0px 0px -10% 0px" },
);

export const revealOnScroll = () => {
  for (const el of document.querySelectorAll(
    "[data-reveal]:not(.is-visible)",
  )) {
    observer.observe(el);
  }
};
