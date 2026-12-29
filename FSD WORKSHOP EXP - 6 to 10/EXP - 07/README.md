# EXP 07: studentDB setup

## Run kaise karein
```bash
npm install
npm start
```

MongoDB server chalu hona chahiye (local), ya `.env` / `MONGO_URI` me Atlas URI daalein.

Install: MongoDB Community Server (mongodb.com se), Windows par "Install as a Service" chunein. Atlas use karna ho to:
- PowerShell: `$env:MONGO_URI="your-atlas-uri"; npm start`
- Mac/Linux: `MONGO_URI="your-atlas-uri" npm start`
