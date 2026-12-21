# TECHNOVATION 2027

A space-themed festival website for Career Point University. Visitors can travel through a planetary journey, browse event categories, and explore event details.

## Features

- Interactive solar-system landing experience with planet navigation
- Eight planet destinations linked to festival event categories
- Searchable event browser and individual event profiles
- Event information including schedules, fees, eligibility, rules, coordinators, and prizes where available
- Responsive layouts for desktop and mobile
- Gold glow and hover effects on prize cards
- Official Google Form links for registration

## Run locally

Install Node.js 20 or newer and npm, then run

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build and run the production version

```bash
npm run build
npm run start
```

## Main routes

| Route | Description |
| --- | --- |
| `/` | Solar-system journey |
| `/planets/[slug]` | Planet destination and its event category |
| `/events` | Event browser |
| `/events/[slug]` | Individual event profile |
| `/hackathon` | Grand Hackathon information |
| `/schedule` | Festival schedule |
| `/about` | About the festival |
| `/sponsors` | Sponsors |
| `/resources/[slug]` | Resource pages, including FAQ |
| `/register` | Link to the official registration form |

## Project structure

```text
app/                 Next.js App Router pages and shared components
app/globals.css      Site styles and responsive layouts
lib/events.ts        Event data, categories, and planet mapping
lib/firebase-client.ts  Optional Firebase client configuration
public/              Images, planet textures, and other assets
scripts/             Asset generation utilities
firestore.rules      Firestore security rules
```

## Updating content

Edit `lib/events.ts` to update event descriptions, dates, prizes, rules, and categories. Planet destination metadata is also defined there. The landing journey labels are in `app/page.tsx`.

Global styling lives in `app/globals.css`. Event profiles are rendered by `app/events/[slug]/page.tsx`.

## Registration and Firebase

The current registration links open the official Google Form. The repository also includes a separate Firebase registration wizard and Firestore rules for optional integration. The public registration page currently links to Google Forms.

For Firebase configuration, see [FIREBASE_SETUP.md](FIREBASE_SETUP.md) and `.env.local.example`. Keep `.env.local` and any private credentials out of Git. Check `git status` before committing environment files.

## Stack

Next.js 14, React 18, TypeScript, CSS, and Firebase SDK.
