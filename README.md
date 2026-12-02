# TaskMaster API

Backend for TaskMaster by Productivity Inc. Users sign up, log in, and manage their own projects and the tasks inside them. Built with Node, Express, MongoDB/Mongoose, bcrypt and JWT.

## Data models

| Model   | Fields                                                                          | Relationship           |
|---------|---------------------------------------------------------------------------------|------------------------|
| User    | username, email (unique), password (hashed)                                     | owns many Projects     |
| Project | name, description, user (ref: User)                                             | belongs to one User    |
| Task    | title, description, status (To Do / In Progress / Done), project (ref: Project) | belongs to one Project |

## Endpoints

🔓 = public, 🔒 = needs a token, 👑 = must own it

| Method | Route                                | What it does                    |
|--------|--------------------------------------|---------------------------------|
| POST   | /api/users/register 🔓               | Create a user                   |
| POST   | /api/users/login 🔓                  | Log in, get a JWT               |
| POST   | /api/projects 🔒                     | Create a project                |
| GET    | /api/projects 🔒                     | My projects only                |
| GET    | /api/projects/:id 🔒👑               | One project                     |
| PUT    | /api/projects/:id 🔒👑               | Update a project                |
| DELETE | /api/projects/:id 🔒👑               | Delete a project                |
| POST   | /api/projects/:projectId/tasks 🔒👑  | Add a task to my project        |
| GET    | /api/projects/:projectId/tasks 🔒👑  | Tasks in my project             |
| PUT    | /api/tasks/:taskId 🔒👑              | Update a task (via its project) |
| DELETE | /api/tasks/:taskId 🔒👑              | Delete a task (via its project) |

## Setup

```bash
npm install
cp .env.example .env   # then fill in MONGO_URI, PORT, JWT_SECRET
npm run dev
```

Send the token from login as a header: `Authorization: Bearer <token>`.
