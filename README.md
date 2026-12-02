# STEAMIES Website

The STEAMIES website is built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## GitHub Pages

The site is configured for a static export. Before the first deployment, set
**Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
After that, pushes to the `main` branch run the deployment workflow
automatically; it can also be started manually from the repository’s Actions
tab.

The workflow sets the appropriate base path for either a project site or a
`username.github.io` site. Brand images in `public/brand` are included in the
export and referenced with that base path, including the circular STEAMIES logo
and division logos.

The newsletter form sends email sign-ups to the configured FormSubmit endpoint.
The contact form is still a preview and does not send or store messages.
