# SENTINEL — Surveillance Dashboard

A professional 3-level surveillance alert monitoring dashboard built with React.

## Prerequisites
- Node.js v16+ installed on your machine
- npm (comes with Node.js)

## Getting Started

### 1. Install dependencies
Open a terminal, navigate to this folder, and run:
```
npm install
```

### 2. Start the development server
```
npm start
```

This will open the app at **http://localhost:3000** in your browser automatically.

## Features
- **Executive View** — Enterprise-wide alert overview (default landing page)
- **Surveillance View** — Drill down into Trade or Comm Surveillance
- **Function View** — Drill down into individual function (FX, CX, DX, MX, TX, WX, AX, GX)
- **Region Tabs** — Filter all data by ALL / APAC / EMEA / AMER
- **KPI Tiles** — % Open alerts with flip-to-trend sparkline charts
- **SLA Breach indicator** — Alerts when ≥ 90% alerts are open
- **Aging Table** — Breakdown by ≤3 days, 3–7 days, 7–14 days, 14+ days
- **Collapsible Sidebar** — Save screen space

## Data Source
The app uses the embedded CSV data (300 rows) in `src/App.jsx`.
A copy of the raw CSV is also in `public/surveillance_data.csv`.

To replace with a SQL database in the future, swap out the `ALL_DATA` constant
at the top of `src/App.jsx` with an API fetch call.

## Build for Production
```
npm run build
```
This creates an optimized build in the `build/` folder ready to deploy.

## Folder Structure
```
sentinel-app/
  public/
    index.html              # HTML shell
    surveillance_data.csv   # Raw data file (reference copy)
  src/
    App.jsx                 # Main dashboard component (all logic + UI)
    index.js                # React entry point
  package.json              # Dependencies & scripts
  README.md                 # This file
```
