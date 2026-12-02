# Notes (for the README and reflection)

## Reused from secure-notes-api
- config/connection.js, models/User.js, utils/auth.js, routes/index.js: no changes
- models/Note.js -> models/Project.js
- routes/api/noteRoutes.js -> routes/api/projectRoutes.js
- userRoutes.js: added duplicate-email error (code 11000) and the same login error for wrong email or password

## New terms
- **Nested route**: a URL like `/projects/:projectId/tasks` that shows a task lives inside a project.
- **11000**: MongoDB's "duplicate key" error code, thrown when a `unique` field is already taken.
- **timestamps: true**: Mongoose option that adds `createdAt` and `updatedAt` automatically.

## Trip-ups
