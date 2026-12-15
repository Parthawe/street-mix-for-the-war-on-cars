# Reclaim the Curb design system

The page reads like a neighborhood street plan. Condensed headlines borrow their proportions from painted signs. Crosswalk bars form the site mark. The 2D map is the main illustration and the primary tool.

## Foundations

| Token | Use |
| --- | --- |
| Paper `#eef2e5` | Site and control surfaces |
| Ink `#162921` | Primary text |
| Green `#18543f` | Actions, selected controls, links on paper |
| Deep `#14392e` | Listening-guide section |
| Lime `#e1f2a5` | Listening-guide labels and focus accent |
| Line `#c2c8b8` | Quiet dividers |
| Edge `#778877` | Interactive outlines |
| Focus `#a74923` | Keyboard focus on paper |

Use Barlow Condensed for short headlines and DM Sans for reading and controls. Self-host the Latin font subsets. Keep action targets at least 44 pixels tall and allow text to wrap.

## Components

- **Street lab.** Place the brief beside its next action. Keep the diagram, curb choices, crossing toggle, and result together. The map illustrates each decision and nearby text describes what changed.
- **Choice buttons.** Use a visible label and `aria-pressed`. Treat the curb uses as mutually exclusive. The crossing toggle is independent. Feedback uses words alongside color, and completed briefs stay visible until the visitor changes the layout or brief.
- **Episode guide.** Use plain editorial rows or columns with title, topic, one sentence and a direct episode or transcript link. Keep the main show platforms in one group.
- **Walkthrough.** Give the prospect a direct path to discuss the concept. Keep the independent attribution visible.

On narrow screens the lab moves below the headline, controls wrap, and episode items stack. Reduced-motion preferences disable smooth scrolling. Without JavaScript, show the static diagram, its description and the listening guide.

Design review references · [Impeccable](https://impeccable.style/) · [DesignWhich Project Design Standard](https://designwhich.works/guidelines/standard.md)
