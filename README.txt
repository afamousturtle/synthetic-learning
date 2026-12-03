COVERLINE — FULL COVERAGE: COGNOVA & SYNTHETIC LEARNING

A news site gathering coverage of Cognova and its Synthetic Learning technology from publications around the world: business, science and health, society, culture, technology, policy and opinion. The site's date is Friday 9 June 2045.

The companion site is Cognova's own company website (https://afamousturtle.github.io/cognova/). Coverline links to it; Cognova does not link back. Content follows Cognova.md in the cognova repository.

PAGES

  #/             Full coverage: lead story, latest, tone of coverage, gains and harms, filterable feed, timeline, sources
  #/story/<id>   Article pages, each styled with its publication's wordmark
  #/impact       Explainer: "Is Synthetic Learning good for society?" Balance sheet of gains and harms, five open questions, who gains and who bears the risk, limits, and an assessment
  #/interviews   Coverline Conversations: student, HR director, Cognova’s CEO and neuroscientist Alice Song
  #/timeline     2033 to 2045, with the stories from each year

Publications (all fictional): Ledger & Line, Synapse Weekly, The Clinical Record, Northgate Review, Common Ground, ATRIUM, bytefront, Civic Brief.

FILES

  website/index.html   page shell
  website/data.js      stories, publications, impacts, open questions, interviews and timeline
  website/app.js       rendering, routing, generated illustrations, theme switch
  website/style.css    editorial styling, light and dark themes
  website/interviews/  interview videos (Git LFS)

PREVIEW

  python3 -m http.server 4174 --directory website

The interview videos are stored with Git LFS. Run git lfs pull to play them locally.

DEPLOYMENT

.github/workflows/deploy-pages.yml publishes the site to GitHub Pages on every push to the default branch. scripts/build_pages.py copies the site files and the LFS videos into _site.

Course: NYU Shanghai INTM-SHU 124, Emerging Technologies & Computational Arts.
