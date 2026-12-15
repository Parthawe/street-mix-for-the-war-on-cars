# Reclaim the Curb

An independent website concept for [The War on Cars](https://thewaroncars.org/about/). Try the Saturday Market setup to replace four curbside parking spaces with stalls and seating and shorten the crosswalk. Use Existing street to see the original block without losing your edits. Each curb choice points to a related episode or transcript.

## Run locally

Run `python3 -m http.server 4178` in this directory and open [the local site](http://localhost:4178/). Open `?layout=market#street` to start with the market proposal applied. There is no build step. GitHub Pages serves the static files. With scripting unavailable, visitors can still see a static diagram and open the listening guide. Street motion can be paused and starts paused when reduced motion is requested.

## Design and sources

The design tests whether an interactive street diagram helps a first-time visitor pick an episode. Each drawing uses the same illustrative footprint and carries no traffic estimates. The artwork is drawn from original Canvas shapes. The listening guide uses editorial selections from the official show. See [the design system](DESIGN.md) for the visual rules and component states.

- [The High Cost of Free Parking with Donald Shoup](https://thewaroncars.org/2023/01/17/the-high-cost-of-free-parking-with-donald-shoup/)
- [Streetfilms with Clarence Eckerson](https://thewaroncars.org/episode-183-streetfilms-with-clarence-eckerson-final-web-transcript/)
- [On the Bus with Pat Kiernan and Jamie Stelter](https://thewaroncars.org/episode-38-on-the-bus-with-pat-kiernan-and-jamie-stelter-final-web-transcript/)
- [Cities for Children with Tim Gill](https://thewaroncars.org/episode-158-cities-for-children-with-tim-gill-final-web-transcript/)
