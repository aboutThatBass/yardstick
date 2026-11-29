# Yardstick

## Getting Started

Make sure Node.js (20.19+ in the 20.x series, or 22.12+) and npm are installed. Open a terminal in the project root and run:

```sh
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### Windows PowerShell Workaround

If PowerShell prevents npm from running due to its script execution policy, use the `.cmd` commands instead:

```powershell
npm.cmd install
npm.cmd run dev
```

To stop the development server, press `Ctrl+C`.

## About Yardstick

Yardstick is a minimalist golf tracking application designed to make recording shots and tracking round statistics as simple and unobtrusive as possible.

The goal is to spend less time interacting with an app and more time playing golf.

## Features

- 9-hole and 18-hole rounds
- Course and tee selection
- Golf hole maps
- Stroke, putt, and penalty tracking
- Fairway, GIR, and short-game statistics
- Traditional scorecard and round summary
- Round history

## Technology Stack

- Svelte 5
- SvelteKit
- TypeScript
- Vite
- JSON course data

## Project Structure

```text
src/
├── lib/
│   ├── components/    UI components
│   ├── data/          Golf course data
│   ├── state/         Round state management
│   ├── types/         TypeScript data models
│   └── utils/         Utility functions
│
└── routes/            Application entry point

static/                Images and static assets
```

## Additional Commands

Check for TypeScript and Svelte errors:

```sh
npm run check
```

Create a production build:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

Windows users experiencing PowerShell execution policy errors can substitute `npm.cmd` for `npm` in any of these commands.
