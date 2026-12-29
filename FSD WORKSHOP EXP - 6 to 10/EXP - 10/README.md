# Student REST API (Express + MongoDB)

## Run kaise karein
```bash
npm install
npm start
```

MongoDB server chalu hona chahiye (local), ya `.env` / `MONGO_URI` me Atlas URI daalein. `.env.example` ko copy karke `.env` banayein (agar `.env` na ho).

## API
| Method | Route | Kaam |
|---|---|---|
| POST | /students | Naya student (201) |
| GET | /students | Sab students (`?minAge=20` optional) |
| GET | /students/:id | Ek student |
| PUT | /students/:id | Update |
| DELETE | /students/:id | Delete |

Sample POST body:
```json
{ "name": "Aman", "age": 21, "course": "CSE" }
```

## Folder structure
`config/` DB connection, `models/` schema, `controllers/` logic, `routes/` URLs, `server.js` entry point.

## GitHub par push
Pehle github.com par ek khaali repository banayein, phir is folder me:
```bash
git init
git add .
git status        # .env aur node_modules list me NAHI hone chahiye
git commit -m "Student REST API"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
