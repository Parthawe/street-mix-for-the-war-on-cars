# Reclaim the Curb design system

The [DesignWhich Project Design Standard v1.2.0](https://designwhich.works/guidelines/standard.md) and the portfolio’s editorial opening guided the hierarchy. Put the show name beside a real street and surface one episode immediately below. The smaller serif headline and its playback controls share one dark band. The newsletter uses a separate rule and a brick-red action, so its subscription is distinct from listening.

The lead takes its generous scale and focused interaction from [Apple’s MacBook Air page](https://www.apple.com/macbook-air/). [Pinterest’s identity guide](https://guide.pinterest.com/design/visual-identity-example/) describes a [black and orange rules grid](https://www.pinterest.com/pin/114419646775911322/) and [red and black manual spreads](https://www.pinterest.com/pin/471752129721547511/). That informed the single accent and repeated hard rules. The direct pins were inaccessible during review. The map retains its shop signs, brick sidewalks, striped awnings, and curb markings.

The 34th Avenue photograph is by [CastIronSeasoner, via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:34th_Avenue_Open_Streets,_Jackson_Heights,_Queens,_NYC,_June_2026.jpg), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It is downscaled and cropped in the page layout.

## Foundations

| Token | Use |
| --- | --- |
| Paper `#f7f3e9` | Page |
| Ink `#1a251e` | Text, episode band, selected controls |
| Signal `#fadd9d` | Primary listening action on ink |
| Surface `#fffdf6` | Drawing frame and controls |
| Rule `#cfcec4` | Secondary dividers |
| Edge `#94968a` | Interactive outlines |
| Brick `#a73523` | Newsletter action, curb marker and completed brief |
| Blue `#31575e` | Crossing marker |
| Focus `#194c71` | Keyboard focus on light backgrounds |

Use DM Sans for the display masthead, section headings and controls, Source Serif 4 for story titles and the show description, and monospace for dates and map labels. The fonts are self-hosted. Keep drawing controls at least 44 pixels tall and allow text to wrap.

## Components

- **Street lab.** The drawing is the primary feature. Numbered markers connect the edited curb and crosswalk to their exact controls. Each marker appears when its feature differs from the existing layout. Keep a direct link from the mobile controls back to the drawing.
- **Comparison.** Existing street shows four parking spaces and the full-width crosswalk. Your layout holds the visitor's choices even when they look at the existing street. An explicit shortcut applies both goals for the current brief.
- **Choice buttons.** Use a visible label and `aria-pressed`. Treat the curb uses as mutually exclusive. The crossing toggle is independent. Feedback uses words alongside color, and completed briefs stay visible until the visitor changes the layout or brief.
- **Episode guide.** Lead with one featured episode. Start playback with the official audio feed after the visitor presses Listen. Use the provider’s embedded player when direct audio fails or is unavailable. Recent episodes come from the official feed and use canonical article URLs when available. Group podcast platforms together and give search a labeled field.
- **Newsletter.** Give The Traffic Report a place on the homepage. Keep the archive link and use the hosts' free Patreon route while the newsletter moves. The concept does not collect addresses.
- **3D study.** Load the Blender model and Three.js only after a visitor opens the study. Give the comparison and camera keyboard-operable controls. Keep the 2D map available if WebGL fails.
- **Walkthrough.** Give the prospect a direct path to discuss the concept. Keep the independent attribution visible.

At 760 pixels and below, the masthead, photo, listening controls and newsletter stack in reading order. On narrow screens the drawing comes before its editor and episode items stack. Only moving people and vehicles redraw as time advances. Pause the animation offscreen or in a hidden tab, keep a visible pause control, and start paused when reduced motion is requested. Without JavaScript, show the static existing street and the listening guide.

Design review references · [Impeccable](https://impeccable.style/) · [DesignWhich Project Design Standard](https://designwhich.works/guidelines/standard.md)
