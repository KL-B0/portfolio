# Portfolio

A pleasant presentation of my crafts and projects, built to be responsive and quick to load.

[![Trunk pipeline status](https://gitlab.com/KL-B0/portfolio/badges/trunk/pipeline.svg)](https://gitlab.com/KL-B0/portfolio/-/commits/trunk)
[![Latest release version](https://gitlab.com/KL-B0/portfolio/-/badges/release.svg)](https://gitlab.com/KL-B0/portfolio/-/releases)

## Requirements

The project needs [Node.js](https://nodejs.org/) 26.8 or later.

Use the package manager [npm](https://www.npmjs.com/package/npm) to install the project dependencies.

```bash
npm install
```

## Usage

Use the following command to run a local development server at `localhost:4321`.

```bash
npm run dev
```

Use the following command to generate a production build at `./dist/`.

```bash
npm run build
```

## Project structure

The layout follows [AstroPaper](https://github.com/satnaing/astro-paper).

```bash
/
├── public/               # favicons
├── src/
│   ├── assets/icons/     # SVG icons, used as components
│   ├── components/
│   ├── content/projects/ # project articles, one folder per language
│   ├── i18n/             # interface translations
│   ├── layouts/
│   ├── pages/
│   ├── styles/           # Tailwind theme and typography
│   ├── types/
│   ├── utils/
│   ├── config.ts
│   └── content.config.ts
├── portfolio.config.ts   # site details and social links
└── astro.config.ts
```

## Project covers

The newest project comes first and has the largest cover.

Drawings live in `src/components/covers/` and are linked to the name of the project file in `ProjectCover.astro`.
Projects without a drawing show a quiet pattern generated from that name.
Set `cover` in the front matter to show an image instead, such as a screenshot.
Images are cropped to a 12:7 ratio on the first project and 2:1 on the others, starting from the top left corner.

```yaml
cover: ../../../assets/projects/embothy.png
```

## Contributing

Feel free to open any issue [here](https://gitlab.com/KL-B0/portfolio/-/issues).

## Acknowledgment

Huge thanks to the following projects, which have made mine possible:

- [Astro](https://astro.build/)
- [AstroPaper](https://astro-paper.pages.dev/)
- [Lucide icons](https://lucide.dev/)
- [Netlify](https://www.netlify.com/)
- [Satori](https://github.com/vercel/satori)
- [sharp](https://sharp.pixelplumbing.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## License

[MIT](https://choosealicense.com/licenses/mit/)
