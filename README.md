# Coverline

Coverline is a speculative news site set on **9 June 2045**. In this world, the Singapore company Cognova can write a skill into a person's brain. Eight fictional publications follow what happens when that ability reaches clinics, workplaces and concert halls. Coverline brings their reporting together so readers can see why the same technology looks different to a worker, a scientist or a musician.

[Read Coverline](https://afamousturtle.github.io/synthetic-learning/) · [Visit Cognova’s companion site](https://afamousturtle.github.io/cognova/)

## Inside the coverage

A good place to start is [the Instant Orchestra](https://afamousturtle.github.io/synthetic-learning/#/story/instant-orchestra). Eighty beginners acquire the knowledge to read Beethoven’s Fifth. On stage, they discover how much of playing an instrument lives in their hands. In [the career changers’ story](https://afamousturtle.github.io/synthetic-learning/#/story/career-changers), the same technology offers displaced workers a way to earn again before their savings run out.

- **[Perspectives](website/index.html#/perspectives)** brings together reporting across education, employment, technology governance, health, culture and public policy. Each reading path follows a decision that different people have reason to see differently.
- **Full coverage** collects 23 articles. Filter by section or editorial stance, or use the yearly chart to see how many positive, mixed and critical stories appeared in each year.
- **[The impact](https://afamousturtle.github.io/synthetic-learning/#/impact)** traces arguments about access, employment and consent back to the articles that raise them. The [timeline](https://afamousturtle.github.io/synthetic-learning/#/timeline) follows the story from the early research in 2033 to the March of Hours in 2045.
- **[Coverline Conversations](https://afamousturtle.github.io/synthetic-learning/#/interviews)** features four video interviews with a student, an HR director, Cognova’s co-founder and a neuroscientist. Each includes its recording date and a written Q&A.

The reporting and reader discussions are written within the fictional setting. AI-generated editorial images depict scenes from the stories. Product screenshots and sample credentials come from the companion Cognova project.

## Local preview

From the repository root, use Git LFS to download the four interview videos, then serve the static site with Python 3.

```sh
git lfs pull
python3 -m http.server 4174 --directory website
```

Open [localhost:4174](http://localhost:4174/). The homepage, articles and interviews share a hash router. The [About page](website/about.html) is a standalone HTML document.

## Editing and deployment

| File or directory | Contents |
| --- | --- |
| [website/data.js](website/data.js) | Articles, outlets, dates, editorial stances, interviews and timeline entries |
| [website/app.js](website/app.js) | Page rendering, routing, photo captions and placement within articles |
| [website/comments.js](website/comments.js) | Fictional reader profiles, comments, replies and initial like counts |
| [website/media](website/media) | Editorial images, product and certificate illustrations, thumbnails and reader avatars |
| [website/interviews](website/interviews) | Interview videos stored with Git LFS |
| [website/style.css](website/style.css) and [website/masthead.js](website/masthead.js) | Editorial layout, shared masthead and theme controls |

The [GitHub Pages workflow](.github/workflows/deploy-pages.yml) publishes the site after each push to the default branch. To build the same package locally, run `python3 scripts/build_pages.py`.

Created for *Emerging Technologies & Computational Arts* (INTM-SHU 124), NYU Shanghai. The project’s technology and institutions follow the [Cognova setting](https://github.com/afamousturtle/cognova/blob/main/Cognova.md).
