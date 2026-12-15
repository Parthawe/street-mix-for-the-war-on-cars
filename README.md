# The War on Cars · Website concept

An independent website concept for [The War on Cars](https://thewaroncars.org/about/). It combines listening, archive search, The Traffic Report, membership, store, book, events, and advertising links with the Reclaim the Curb street lab. Try the Saturday Market setup to replace four curbside parking spaces with stalls and seating and shorten the crosswalk. Use Existing street to see the original block without losing your edits.

## Run locally

Run `python3 -m http.server 4178` in this directory and open [the local site](http://localhost:4178/). Open `?layout=market#street` for the market proposal. GitHub Pages serves the committed static files. To rebuild the optional 3D view, run `npm ci` and `npm run build:3d`. Run `blender --background --factory-startup --python tools/build-street.py` to regenerate the model.

The featured episode remains usable during a feed outage. When the public feeds respond, the guide uses audio enclosures and player IDs from Libsyn and canonical show-notes links from the show’s website. Listen starts playback on the page. The official player remains available as a fallback. Archive search goes to the official site. The newsletter uses the free Patreon update route from [the hosts’ move announcement](https://thewaroncars.substack.com/p/moving-our-newsletter-other-business). Past issues link to the archive.

## Design and sources

The design tests whether an interactive street diagram helps a first-time visitor pick an episode. Each drawing uses the same illustrative footprint and carries no traffic estimates. The artwork is drawn from original Canvas shapes. The listening guide uses editorial selections from the official show. See [the design system](DESIGN.md) for the visual rules and component states.

- [The High Cost of Free Parking with Donald Shoup](https://thewaroncars.org/2023/01/17/the-high-cost-of-free-parking-with-donald-shoup/)
- [Streetfilms with Clarence Eckerson](https://thewaroncars.org/episode-183-streetfilms-with-clarence-eckerson-final-web-transcript/)
- [On the Bus with Pat Kiernan and Jamie Stelter](https://thewaroncars.org/episode-38-on-the-bus-with-pat-kiernan-and-jamie-stelter-final-web-transcript/)
- [Cities for Children with Tim Gill](https://thewaroncars.org/episode-158-cities-for-children-with-tim-gill-final-web-transcript/)
