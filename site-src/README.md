# kwanfelix.me, the source

The website is built from this folder. The built files sit one level up, in the root of the repository, where GitHub Pages serves them.

## Change something

| What | Where |
| --- | --- |
| Projects, jobs, study, awards, certificates, volunteer work | `src/data/content.ts` |
| Name, headline, links, email | `src/data/profile.ts` |
| Questions on the Contact page | `src/data/faqs.ts` |
| Pictures | `public/` |
| 3D animations | `public/3d/` |

## Build

```bash
npm install
npm run build
npm run publish-files
```

`npm run build` checks the code and makes `dist/`, with one page file for each address.
`npm run publish-files` copies `dist/` to the root of the repository. It does not commit or push.

To see changes while you edit, run `npm run dev`.

## Design

Based on [portfolio-template](https://github.com/brewed-ops/portfolio-template) by BrewedOps, used for a personal portfolio. See `LICENSE`.
