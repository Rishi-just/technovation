# TECHNOVATION 2027

A space-themed festival website for Career Point University, Kota. Visitors can explore the solar-system journey, browse event categories, and find participation details for individual events.

## Features

- Interactive solar-system landing experience with eight planet destinations
- Event categories mapped to planets
- Searchable event browser with category filters
- Event profiles showing available dates, venues, fees, eligibility, rules, coordinators, and prizes
- Festival schedule, FAQ, and information pages
- Responsive desktop and mobile layouts
- Registration links to the official Google Form

## Getting started

Install Node.js 20 or newer and npm. From the project directory, run

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build, run

```bash
npm run build
npm run start
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Solar-system journey |
| `/planets/[slug]` | Planet and its event category |
| `/events` | Search and filter events |
| `/events/[slug]` | Individual event details |
| `/hackathon` | Grand Hackathon information |
| `/schedule` | Day-by-day program overview |
| `/about` | Festival overview |
| `/sponsors` | Sponsor announcements |
| `/resources/faq` | Frequently asked questions |
| `/register` | Link to the official registration form |

## Project structure

```text
app/                           Next.js App Router pages and components
app/globals.css                Site styles and responsive layouts
lib/events.ts                  Event data, categories, and planet mapping
public/                        Images, textures, and homepage assets
public/technovation-background/  Solar-system homepage assets
scripts/                       Asset generation utilities
```

## Updating content

- Edit `lib/events.ts` for event descriptions, dates, fees, prizes, rules, and category mappings.
- Edit `app/page.tsx` for landing journey labels.
- Edit `app/resources/[slug]/page.tsx` for FAQ and resource content.
- Edit `app/globals.css` for shared styles.

The registration buttons currently open the official Google Form. Registration and any fee instructions are handled by the organizers.

## Stack

Next.js 14, React 18, TypeScript, and CSS.

## Design credits

Kanak, Rishi, Shivansh, Jatin, and Milind.
