# Simple Express REST API

This is a minimal REST API built with Node.js + Express. It stores data in-memory (array) and exposes several endpoints.

## Endpoints
- `GET /` - health check
- `GET /users` - list all users
- `POST /users` - create a user (JSON body: `name`, `email`, optionally `age`)
- `GET /users/:id` - get user detail
- `PUT /users/:id` - update user
- `DELETE /users/:id` - delete user

## Response format
All responses use a JSON wrapper:
```json
{
  "status": "success" | "error",
  "message": "human readable message",
  "data": { ... } | null,
  "errors": [...] // optional
}
```

## Run locally
Requirements: Node.js (18+), npm

```bash
# install
npm install

# start
npm start

# or in development
npm run dev
```

Server will run on `http://localhost:3000` by default.

## Validation
Uses `express-validator` to validate incoming `POST` and `PUT` requests.

## Deploying
You can deploy to services like Render, Railway, or Vercel.

### Quick steps to deploy to Render (example)
1. Create a public GitHub repository and push this project.
2. Go to Render dashboard -> New -> Web Service.
3. Connect GitHub, select the repository.
4. Build command: `npm install`
5. Start command: `npm start`
6. Set environment `PORT` if needed (Render provides automatically).
7. Create the service — Render will build and deploy and give you a public URL.

### Quick steps to deploy to Railway
1. Push to GitHub.
2. In Railway, create new project -> Deploy from GitHub -> select repository.
3. Railway will detect Node and run build/start.

## Example requests
Create a user:
```bash
curl -X POST https://your-deploy-url/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Fathimah","email":"fathimah@example.com","age":22}'
```

Get list:
```bash
curl https://your-deploy-url/users
```

## Git commands to create repo and push
```bash
git init
git add .
git commit -m "Initial commit - simple express api"
# create repo on GitHub (via website) then:
git remote add origin git@github.com:<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

## Notes
- Data is in-memory; restart will reset users.
- If you want a persistent DB, swap for SQLite / MongoDB and update code.
