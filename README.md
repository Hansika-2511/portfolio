# Portfolio

Personal portfolio site built with Next.js — single-page layout with hero, about (stack + bio), experience, education, projects, achievements, contact, and footer.

## Stack

- **Next.js** 16 (App Router)
- **React** 19
- **TypeScript**
- **Tailwind CSS** 4

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Development server       |
| `npm run build` | Production build        |
| `npm run start` | Run production server   |
| `npm run lint`  | ESLint                  |

## Project structure

```
src/
  app/           # App Router — layout, globals.css, page
  components/    # Section components (Hero, About, Experience, …)
  site.ts        # Name, bio, social links, about copy — edit here first
public/          # Static assets (profile image, etc.)
```

Most copy and metadata live in **`src/site.ts`**. Section-specific lists (e.g. jobs, projects) are in their components under **`src/components/`**.

## Customization

1. Update **`src/site.ts`** for identity, hero phrases, about text, chips, and social URLs.
2. Replace images in **`public/`** and point `profileImage` in `site.ts` if needed.
3. Tech stack icons in About use [Devicon](https://devicon.dev/) via jsDelivr; adjust the `STACK_TECH` list in **`src/components/About.tsx`**.

## Deploy

Build with `npm run build`, then deploy the output anywhere that supports Node (e.g. [Vercel](https://vercel.com)). See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for details.
