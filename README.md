# Kasish Sahu — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide.

## Run locally

```bash
npm install
npm run dev
```

Create a `.env.local` file in the project root to enable the email handoff and add your LinkedIn profile:

```dotenv
VITE_CONTACT_EMAIL=kasishsahu10@gmail.com
VITE_LINKEDIN_URL=https://www.linkedin.com/in/kasish-sahu-94154028a
```

The contact form validates its fields, then opens the visitor's default email application with a prefilled draft. It does not store or transmit messages through this site. Restart the Vite server after changing environment variables.

Add your portrait as `public/profile.jpg` to show it in the hero. The site uses a center-cropped, rounded frame and does not apply filters or alter the photo.

The downloadable resume is `public/Kasish-Sahu-Resume.pdf`. Replace this file when you publish an updated resume.

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to a Git repository and import it in [Vercel](https://vercel.com/new).
2. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
3. Add `VITE_CONTACT_EMAIL` and `VITE_LINKEDIN_URL` under **Project Settings → Environment Variables**, using your real details.
4. Deploy. Vercel rebuilds the project when you push subsequent changes.

The static site requires no server-side runtime. The contact form uses a `mailto:` handoff rather than an undisclosed form service; visitors need a configured email app to send their message.
