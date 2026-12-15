# Reclaim the Curb design system

The frame follows the [portfolio](https://designwhich.works/)'s case-study opening. Give the interactive work the main gutter, use a serif title and a short introduction, and keep controls and captions beside the evidence. The map's own visual language comes from shop signs, brick sidewalks, striped awnings, and curb markings.

The review draft pairs one lead episode with an actual Open Street photograph in a dark green frame. Keep the newsletter in its own warm strip immediately below. The photographic scale and short list of actions draw from [Apple’s product-page hierarchy](https://www.apple.com/macbook-air/) and the restrained lead story arrangement in [Pinterest’s editorial layout references](https://guide.pinterest.com/design/newspaper-format-in-word-processor/).

The 34th Avenue photograph is by [CastIronSeasoner, via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:34th_Avenue_Open_Streets,_Jackson_Heights,_Queens,_NYC,_June_2026.jpg), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It is downscaled and cropped in the page layout.

## Foundations

| Token | Use |
| --- | --- |
| Paper `#f8f7f3` | Page |
| Pine `#1e2c23` | Lead story surface |
| Signal yellow `#f6d375` | Lead listening action |
| Newsprint `#ece6cf` | Newsletter surface |
| Surface `#fffefa` | Drawing frame and controls |
| Ink `#232a27` | Text, selected controls and actions |
| Rule `#cfcec4` | Dividers |
| Edge `#94968a` | Interactive outlines |
| Terracotta `#923e2a` | Curb marker and completed brief |
| Blue `#31575e` | Crossing marker |
| Focus `#194c71` | Keyboard focus |

Use Source Serif 4 for headlines and titles, DM Sans for reading and controls, and monospace for map keys and labels that identify the drawing or its subject. The fonts are self-hosted. Keep drawing controls at least 44 pixels tall and allow text to wrap.

## Components

- **Street lab.** The drawing is the primary feature. Numbered markers connect the edited curb and crosswalk to their exact controls. Each marker appears when its feature differs from the existing layout. Keep a direct link from the mobile controls back to the drawing.
- **Comparison.** Existing street shows four parking spaces and the full-width crosswalk. Your layout holds the visitor's choices even when they look at the existing street. An explicit shortcut applies both goals for the current brief.
- **Choice buttons.** Use a visible label and `aria-pressed`. Treat the curb uses as mutually exclusive. The crossing toggle is independent. Feedback uses words alongside color, and completed briefs stay visible until the visitor changes the layout or brief.
- **Episode guide.** Lead with one featured episode. Start playback with the official audio feed after the visitor presses Listen. Use the provider’s embedded player when direct audio fails or is unavailable. Recent episodes come from the official feed and use canonical article URLs when available. Group podcast platforms together and give search a labeled field.
- **Newsletter.** Give The Traffic Report a place on the homepage. Keep the archive link and use the hosts' free Patreon route while the newsletter moves. The concept does not collect addresses.
- **3D study.** Load the Blender model and Three.js only after a visitor opens the study. Give the comparison and camera keyboard-operable controls. Keep the 2D map available if WebGL fails.
- **Walkthrough.** Give the prospect a direct path to discuss the concept. Keep the independent attribution visible.

On narrow screens the drawing comes before its editor and episode items stack. Only moving people and vehicles redraw as time advances. Pause the animation offscreen or in a hidden tab, keep a visible pause control, and start paused when reduced motion is requested. Without JavaScript, show the static existing street and the listening guide.

Design review references · [Impeccable](https://impeccable.style/) · [DesignWhich Project Design Standard](https://designwhich.works/guidelines/standard.md)
