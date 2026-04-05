# Athletiq Frontend

Next.js 15 frontend for the Athletiq athlete performance tracking platform.

## Tech Stack

- **Next.js 15** (App Router) — React framework
- **TypeScript** — type-safe development
- **Tailwind CSS** — utility-first styling
- **SWR** — data fetching and caching
- **Recharts** — performance visualizations
- **Radix UI / shadcn** — accessible component primitives
- **React Hook Form + Zod** — form validation
- **Sonner** — toast notifications

## Features

- 🔐 Email OTP authentication (sign up, login, forgot/reset password)
- 🏃 Athlete roster management (create, edit, delete)
- 📊 8 performance metrics: Speed, Stamina, Strength, Heart Rate, VO2 Max, Sleep, Recovery, Fatigue
- 📈 Trend charts, radar overview, metric history
- 🏋️ Training session logging with heatmap + intensity donut chart
- ⚖️ Side-by-side athlete comparison (radar + bar chart)
- 📉 Team analytics with real bulk data
- 🌙 Dark / light theme toggle
- 📌 Collapsible pinnable sidebar

## Project Structure

```
athleiq_frontend/
├── app/
│   ├── (dashboard)/    # Protected dashboard pages
│   │   ├── dashboard/
│   │   ├── athletes/
│   │   ├── analytics/
│   │   ├── compare/
│   │   └── training/
│   └── auth/           # Login, signup, OTP, reset
├── components/
│   ├── auth/           # Auth forms
│   ├── athletes/       # Athlete cards, grid, form, header
│   ├── charts/         # Recharts wrappers
│   ├── layout/         # Sidebar, page header
│   ├── metrics/        # Metric grid, log form, history
│   ├── training/       # Session card, form
│   └── ui/             # Base components (button, input, card…)
├── hooks/              # SWR data hooks
├── services/api/       # API client functions
├── types/              # TypeScript types
└── lib/                # Schemas, utilities
```

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/RakshaKirishnan/Athletiq-frontend.git
cd Athletiq-frontend
```

### 2. Create and configure `.env.local`

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### 5. Build for production

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:8000` |

## Backend

This frontend requires the Athletiq Backend to be running.  
See: [Athletiq Backend →](https://github.com/RakshaKirishnan/Athletiq-backend)

## Notes

- Auth tokens are stored in `localStorage` under `authToken`
- The sidebar pin state is persisted in `localStorage` under `sidebarPinned`
- All API requests include the `Authorization: Bearer <token>` header automatically
