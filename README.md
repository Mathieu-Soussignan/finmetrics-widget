# FinMetrics SaaS Valuation Simulator

An interactive Reddit developer app built with Devvit that allows founders, creators, and entrepreneurs to estimate their SaaS company valuation directly inside Reddit posts.

## Overview

FinMetrics SaaS Valuation Simulator brings real-time financial modeling right into Reddit discussions. Instead of leaving the platform, users can input key metrics (MRR, growth rate, churn rate) and instantly receive an estimated valuation range and key financial insights embedded in the post.

### Key Features

- **Instant SaaS Valuation:** Compute valuation ranges based on industry-standard revenue multiples.
- **Interactive Form:** Simple inputs directly within the Reddit interactive post interface.
- **Zero External Dependency:** Runs fully inside Reddit's Devvit framework.

## How to Configure & Interact

1. Add the FinMetrics app to your post via the Devvit menu.
2. Enter your Monthly Recurrent Revenue (MRR), annual growth, and churn rate.
3. Click "Calculate Valuation" to generate the interactive breakdown directly inside the widget.

## Tech Stack

- [Devvit](https://developers.reddit.com/): Reddit's developer platform
- [Vite](https://vite.dev/): For compiling the webView
- [React](https://react.dev/): For UI
- [Hono](https://hono.dev/): For backend logic
- [Tailwind](https://tailwindcss.com/): For styles
- [TypeScript](https://www.typescriptlang.org/): For type safety

## Commands

- `npm run dev`: Starts a development server where you can develop your application live on Reddit.
- `npm run build`: Builds your client and server projects
- `npm run deploy`: Uploads a new version of your app
- `npm run launch`: Publishes your app for review
- `npm run login`: Logs your CLI into Reddit
- `npm run type-check`: Type checks, lints, and prettifies your app
