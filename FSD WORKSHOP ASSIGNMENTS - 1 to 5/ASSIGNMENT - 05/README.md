# Assignment 5: Student Records REST API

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
{ "name": "Aman", "email": "aman@example.com", "age": 21, "course": "CSE" }
```
