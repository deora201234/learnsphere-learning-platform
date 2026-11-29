# LearnSphere · Universal Learning Platform

LearnSphere is an early, student-friendly learning platform project. The first release focuses on a working Cambridge IGCSE starter journey rather than claiming the full long-term vision is already built.

## What works in this release

- A responsive, dark student-facing homepage links into the guided learning route.
- Choose Cambridge IGCSE, IGCSE 1 or IGCSE 2, a subject, a chapter, and a lesson. IGCSE 1/2 label the course parts; schools may schedule the course differently.
- Two original Biology starter chapters include spoken browser playback, written explanations, simple diagrams, and a one-question practice check.
- The selected route is kept in the current browser tab only. There is no account or cloud sync.
- Subjects without lesson content are labelled as planned.

## What is not included yet

There is no AI tutor, login, database, cloud sync, upload analysis, adaptive planner, parent dashboard, past-paper library, or career/university recommendation system. The homepage's dashboard and practice cards are visual previews. The Biology lessons are original demonstrations and are not official Cambridge material or exam advice.

## Run locally

Open `index.html` in a modern browser. No build or install step is needed. For local speech playback, use a browser that supports the Web Speech API; written lesson content remains available if speech is unavailable.

## Project structure

- `index.html` — homepage
- `learning.html` — guided learning journey
- `js/catalogue.js` — sample programme, level, subject, chapter, and lesson data
- `js/learning.js` — journey state and lesson interactions
- `css/` — homepage and journey styles
- `docs/product-blueprint.md` — long-term product direction and build sequence
- `docs/v1-scope.md` — what this first release includes and excludes

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a change. Do not add private learner information, API keys, or copyrighted course material. Catalogue entries should identify authoritative sources and permitted use.

## License

This project is licensed under the MIT License; see [LICENSE](LICENSE).
