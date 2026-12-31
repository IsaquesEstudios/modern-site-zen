# Project rules

- Import generated contextual photographs directly from app assets; preserve user-provided photographs and keep contextual imagery distinct from technical product depictions to avoid misrepresenting supplied equipment.
- Register new blog articles in both the page catalog and blog catalog so metadata, sitemap entries, and blog/home discovery stay aligned.
- Articles published by the posting panel are JSON files in `src/data/postagens`; they reach `/blog/<slug>`, the blog list, the home carousel and the sitemap on their own. Never register them by hand.
