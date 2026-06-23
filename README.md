# The Butter & Flour Bakery

A modern artisanal bakery website built with Next.js, TypeScript, and Tailwind CSS. Features a full product menu, custom cake builder, shopping cart, loyalty program, and AI-powered cake preview.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **AI:** Google Gemini (`@google/genai`)

## Features

- Browsable menu with category filtering (Breads, Pastries, Cakes, Coffee, Seasonal)
- Shopping cart with quantity controls and upsell suggestions
- Multi-step custom cake inquiry builder
- Filterable photo gallery
- Sweet Rewards loyalty program signup
- Customer testimonials and FAQ
- Fully responsive layout

## Getting Started

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the example env file and add your API key:
   ```bash
   cp .env.example .env.local
   ```
   Set `GEMINI_API_KEY` to your [Google AI API key](https://aistudio.google.com/app/apikey).

3. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with fonts and metadata
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles and Tailwind theme
├── src/
│   └── App.tsx         # Main application component
├── next.config.ts
└── postcss.config.mjs
```

