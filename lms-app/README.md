# LearnSphere LMS

A modern learning management system (LMS) experience built with React and Vite. The app showcases a dashboard-focused interface with course browsing, assignment tracking, calendar planning, and learner profile insights.

## Features

- **Dashboard Overview** – Daily progress snapshot, recommended courses, announcements, and upcoming events.
- **Course Catalog** – Browse featured courses by track, view progress, and jump into details.
- **Course Detail** – Explore modules, assignments, and resume where you left off.
- **Assignments Tracker** – Get a table view of all assignments across courses.
- **Calendar Glance** – Surface upcoming live sessions and mentoring slots.
- **Profile Page** – Highlight learner achievements and preferences.

## Getting Started

```bash
npm install
npm run dev
```

This boots the development server on `http://localhost:5173/` by default.

## Production Build

```bash
npm run build
npm run preview
```

`npm run build` outputs the optimized static assets into the `dist/` directory. Use `npm run preview` to serve the production build locally.

## Project Structure

```
src/
├── components/        # Layout shell & shared UI
├── data/              # Mock LMS data (courses, events, announcements)
├── pages/             # Route-driven screens
├── App.jsx            # Route definitions and layout
├── main.jsx           # Application entry point
├── styles.css         # Global tokens and base styles
└── index.css          # Reset and root styles
```

## Next Steps

- Connect to a backend (REST/GraphQL) to replace mock data.
- Add authentication and individualized user progress.
- Layer in state management (React Query, Zustand, Redux) for real-time updates.
- Extend with assessments, grading rubrics, and messaging.
