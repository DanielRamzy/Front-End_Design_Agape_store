# Agape Streetwear: Storefront Front-End

A landing page and storefront design for **Agape**, a streetwear brand about unconditional love, selling premium hoodies. Clean, minimal design in forest green, charcoal and sand, with a full-screen hero, a product collection, an about section and a contact call-to-action.

![Agape Streetwear home page](docs/screenshot.png)

## Features

- Full-screen hero with a headline and call-to-action
- Product collection grid with reusable product cards
- About, brand values and contact sections
- Sticky header with section navigation
- Responsive layout for mobile, tablet and desktop
- Animations with Framer Motion

## Tech

- **React 19** and **TypeScript**
- **Vite** for development and builds
- **Tailwind CSS 4** with **shadcn/ui** components (Radix UI)
- **Framer Motion** for animation
- **Express** to serve the production build

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # starts the dev server at http://localhost:3000
```

Build and serve for production:

```bash
pnpm build
pnpm start
```

## Project structure

```
client/          the website (React app)
  src/pages/     page components (Home, NotFound)
  src/components/ header, hero, product card, footer and UI components
server/          small Express server for the production build
shared/          constants shared by client and server
ideas.md         design direction and brand notes
```

## License

[MIT](LICENSE)
