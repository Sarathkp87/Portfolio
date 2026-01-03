# Full-Stack Automation Engineer Portfolio

A modern, professional portfolio website built with **Next.js (App Router)** and **Tailwind CSS**. Fully static, ATS-friendly, and optimized for free hosting on Netlify or GitHub Pages.

## Features

- **Modern Dark Theme**: Professional navy primary with cyan accents for a SaaS aesthetic
- **Fully Static**: No server code, APIs, or backend dependencies
- **Mobile Responsive**: Optimized for all device sizes
- **ATS-Friendly**: Clean semantic HTML with proper heading hierarchy
- **Fast Loading**: Static HTML/CSS export for instant page loads
- **Zero Dependencies**: All content is hardcoded and portable

## Sections

- **Hero**: Name, role, summary, and CTA buttons (Resume, GitHub, LinkedIn)
- **About**: Full-stack, AI integration, and automation background
- **Skills**: 4 grouped categories (Frontend, Backend, AI & Automation, DevOps & Cloud)
- **Experience**: Clean timeline layout with 3 past roles
- **Projects**: 6 featured projects with tech badges and GitHub links
- **Contact**: Email and social media links

## Getting Started

### Installation

```bash
npm install
# or
pnpm install
# or
yarn install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Static Export

```bash
npm run build
```

This generates a static `out/` folder with HTML files ready for deployment.

## Customization

Edit the following component files to update your information:

- **`components/hero.tsx`**: Name, role, summary, social links, resume URL
- **`components/about.tsx`**: About section content
- **`components/skills.tsx`**: Skills and categories
- **`components/experience.tsx`**: Work experience and timeline
- **`components/projects.tsx`**: Project list with descriptions and links
- **`components/contact.tsx`**: Email and social media links
- **`components/header.tsx`**: Navigation links (if needed)

## Deployment

### Netlify

1. Push this repository to GitHub
2. Connect your GitHub repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `out`
5. Deploy!

### GitHub Pages

1. Update `next.config.mjs` with your repository name (if not root):
   ```js
   const basePath = '/your-repo-name'
   ```

2. Build and push:
   ```bash
   npm run build
   git add out/
   git commit -m "Deploy portfolio"
   git push
   ```

3. Go to repository Settings → Pages → Deploy from a branch → Select `out` folder

### Vercel

1. Connect your GitHub repo to Vercel
2. Vercel automatically detects `next.config.mjs` with `output: 'export'`
3. Deploy with one click!

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Icons**: lucide-react
- **Fonts**: Geist (Google Fonts)
- **Components**: shadcn/ui
- **Export**: Static HTML/CSS

## Performance

- ✅ No JavaScript required for page display
- ✅ Instant page loads (static HTML)
- ✅ Zero API calls
- ✅ ATS-friendly structure
- ✅ SEO optimized metadata

## License

MIT - Feel free to use this template for your own portfolio!
