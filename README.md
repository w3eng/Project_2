# Art Portfolio Website

A responsive portfolio website for an artist, built with React, TypeScript and Vite. It presents a gallery of works, an about section and a contact form, and is deployed automatically to GitHub Pages.

**[Live demo](https://w3eng.github.io/Project_2/)**

![Screenshot of the website](./docs/screenshot.png)

## Features

- Responsive layout for desktop and mobile
- Hero section, about section, works and gallery
- Contact section
- Smooth-scrolling navigation and a scroll-to-top button
- Accessibility basics (ARIA labels, semantic buttons)
- Automatic deployment with GitHub Actions

## Tech stack

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- ESLint
- GitHub Actions and GitHub Pages

## Getting started

Requirements: Node.js 24 or newer and npm.

```bash
# clone the repository
git clone https://github.com/w3eng/Project_2.git
cd REPO-NAME

# install dependencies
npm install

# start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other scripts

```bash
npm run build     # create a production build in dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## Project structure

```
src/
├── components/   # Hero, About, Works, Gallery, Contact, Navbar
├── assets/       # images and static resources
├── App.tsx       # main layout and page composition
└── main.tsx      # application entry point
```

## Deployment

Every push to the `main` branch triggers the workflow in `.github/workflows/deploy.yml`, which builds the project and publishes it to GitHub Pages.

If you rename the repository, update the `base` option in `vite.config.ts` to match:

```ts
export default defineConfig({
  base: '/REPO-NAME/',
})
```

## What I learned

- Building a multi-section React app with TypeScript
- Managing side effects and cleanup with `useEffect`
- Setting up a CI/CD pipeline with GitHub Actions
- Deploying a Vite project to GitHub Pages

## Author

**Paweł Ziółkowski**
IT technician and painter, based in Częstochowa, Poland

- GitHub: [@w3eng](https://github.com/w3eng)
- Instagram: [@w3ng_art](https://instagram.com/w3ng_art)

## License

This project is licensed under the MIT License. Artwork shown on the website remains the property of the author and may not be reused without permission.
