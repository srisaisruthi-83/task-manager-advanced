# Task Manager Advanced (Login + Edit/Delete + Browser Notifications)

A modern React + Vite + Tailwind project featuring:
- Local login (frontend-only)
- Create/Delete projects
- Add/Edit/Delete tasks
- Mark tasks done
- Search & filter by priority
- **Browser Notifications** for tasks due within the next hour (checks every minute)
- LocalStorage persistence

## Run
```bash
yarn install
yarn dev
```

### Browser Notifications
- The app will request permission on first visit to a project page.
- If a task has a `dueDate` within the next hour and isn't done, a native notification will appear.
- Duplicate notifications are prevented per-task using localStorage.
