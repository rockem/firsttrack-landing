# FirstTrack Waitlist

A beautiful waitlist landing page for **FirstTrack** - a voice recording mobile app designed for musicians, songwriters, and bedroom producers.

## Features

- Modern, responsive design with Astro.js and Tailwind CSS
- Email collection with validation
- Simple JSON-based storage (easily upgradeable to a database)
- Gradient background and glassmorphism design
- Mobile-first approach

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Install dependencies:
```sh
npm install
```

2. Start the development server:
```sh
npm run dev
```

3. Open your browser and visit `http://localhost:4321`

## Commands

| Command                | Action                                       |
| :--------------------- | :------------------------------------------- |
| `npm install`          | Installs dependencies                        |
| `npm run dev`          | Starts local dev server at `localhost:4321`  |
| `npm run build`        | Build your production site to `./dist/`      |
| `npm run preview`      | Preview your build locally, before deploying |

## Project Structure

```text
/
├── public/              # Static assets
├── src/
│   ├── pages/
│   │   ├── index.astro  # Landing page
│   │   └── api/
│   │       └── subscribe.ts  # Email submission API endpoint
│   └── styles/
│       └── global.css   # Tailwind CSS styles
├── waitlist.json        # Email storage (created automatically)
└── package.json
```

## Email Collection

Emails are stored in `waitlist.json` in the project root. Each entry includes:
- Email address (normalized to lowercase)
- Timestamp of submission

The file is automatically created on first submission and is excluded from git via `.gitignore`.

## Upgrading to a Database

To integrate with a database or email service:

1. Replace the file storage in `src/pages/api/subscribe.ts` with your preferred solution:
   - Database (PostgreSQL, MongoDB, etc.)
   - Email service (Mailchimp, ConvertKit, SendGrid, etc.)
   - Serverless function (Vercel, Netlify, etc.)

2. Update the API endpoint to use your chosen service's SDK

## Deployment

This site can be deployed to:
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [Cloudflare Pages](https://pages.cloudflare.com)
- Any static hosting service

Build the project first:
```sh
npm run build
```

Then deploy the `dist/` directory to your hosting provider.

## Customization

- **Colors**: Edit Tailwind classes in `src/pages/index.astro`
- **Copy**: Update text content in `src/pages/index.astro`
- **Features**: Modify the feature cards in the landing page
- **API**: Customize validation and storage in `src/pages/api/subscribe.ts`

## License

MIT