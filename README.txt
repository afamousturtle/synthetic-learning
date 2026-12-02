COGNOVA — SYNTHETIC LEARNING

Open Cognova.html or website/index.html in a browser. Both use website/app.js and website/style.css, so JavaScript and styling edits appear in both after refreshing. No server or installation required. Optional Google Fonts fall back to system fonts offline.

Six tabs: The technology, Research & development, Applications & impact, Artistic Practices, The critiques, Interviews & voices.

Presentation summaries appear first. Read details opens source material; Show details expands all original-text sections. Daylight / Night switches the theme and remembers your choice when browser storage is available.

Interactions: neural visualization with pause/play; five-component technology map; seven-stage pipeline; research-category filters and year selection; six audience groups; societal impact comparison; three artwork views; five critique panels; four interview roles.

The college student interview includes a playable video. Other photos, videos, and interview excerpts are placeholders. HR director works at an employer that has adopted Cognova. Product Ecosystem has been removed.

Text is based on Synthetic Learning (1).md. No invented interview quotations or company slogans. Course credit is in the footer. The company, technology, and research are imaginary, set in 2045.

The website folder includes editable index.html, style.css, and app.js. Upload these three files and the website/interviews folder together to a static host. When opening Cognova.html, keep the website folder alongside it. Cognova.html loads the shared JavaScript and CSS from website; it is not a self-contained file.

GITHUB PAGES DEPLOYMENT

Run in Terminal:
  bash scripts/deploy_to_github_pages.sh

This uploads the folder, configures GitHub Pages to use GitHub Actions, and starts deployment. Sign in if prompted. If GitHub rejects workflow changes due to token scope, run gh auth refresh -h github.com -s workflow and rerun the script.

The deploy-pages.yml workflow deploys pushes to the default branch. It downloads the published MP4 from Git LFS and publishes website/index.html, style.css, app.js, and the video. Only website/interviews/college_student.mp4 is retained; original MOV files and duplicate root-level videos have been removed. To regenerate the MP4 from an external original, run python3 scripts/prepare_interview.py /path/to/college_student.mov.

Deployment progress: https://github.com/afamousturtle/synthetic-learning/actions
Website after successful deployment: https://afamousturtle.github.io/synthetic-learning/
