// Work filters: toggles cards by category and mirrors the choice in ?filter= so it can be shared.
const root = document.querySelector<HTMLElement>("[data-work-index]");

if (root) {
  const filters = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-work-filter]"));
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-work-item]"));
  const count = root.querySelector<HTMLElement>("[data-work-count]");
  let activeFilter = "all";

  const render = (animate: boolean) => {
    let visibleCount = 0;
    items.forEach((item) => {
      const categories = item.dataset.workCategories?.split(" ") ?? [];
      const visible = activeFilter === "all" || categories.includes(activeFilter);
      const wasHidden = item.hidden;
      item.hidden = !visible;
      visibleCount += Number(visible);
      if (animate && visible && wasHidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        item.animate(
          [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
          { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
        );
      }
    });

    if (count) count.textContent = `${visibleCount} ${visibleCount === 1 ? "result" : "results"}`;
    filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter.dataset.workFilter === activeFilter)));

    const url = new URL(window.location.href);
    activeFilter === "all" ? url.searchParams.delete("filter") : url.searchParams.set("filter", activeFilter);
    window.history.replaceState({}, "", url);
  };

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      activeFilter = filter.dataset.workFilter ?? "all";
      render(true);
    });
  });

  const requested = new URLSearchParams(window.location.search).get("filter");
  activeFilter = filters.some((filter) => filter.dataset.workFilter === requested) && requested ? requested : "all";
  render(false);
}
