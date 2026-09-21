# Backend (FastAPI / Python)

1. Instalati `uv` de pe site-ul asta: https://docs.astral.sh/uv/getting-started/installation/
Cautati pe google si asigurati-va ca puteti rula `uv --version`

2. Faceti `cd` in folderul `backend` si rulati asta sa instalati cele necesare:
```
uv sync
```

3. Creati 2 fisiere cu env variables: `.env` si `.env.prod`. Aici sunt chestiile sensitive, parole, etc. O sa va trimit in Telegram continutul lor.

4. Porniti backend-ul si asigurati-va ca nu va apar erori:
```
uv run uvicorn main:app --host 0.0.0.0 --port 8000
```

5. Testati daca merge si intrati pe `localhost:8000`, tre sa vedeti un mesaj acolo.

# Frontend (React / JavaScript)

1. Intalati `nodejs` de pe site-ul asta: https://nodejs.org/en/download
Cautati pe google si asigurati-va ca puteti rula `npm --version`

2. Faceti `cd` in folderul `frontend` si rulati asta sa instalati cele necesare:
```
npm install
```

3. Porniti frontend-ul si asigurati-va ca nu va apar erori:
```
npm run dev
```

4. Testati daca merge si intrati pe `localhost:5173`, ar trebui sa vedeti site-ul.

# Baza de date (MongoDB)

V-am trimis invite la Mongo pe email. Faceti-va cont si vedeti daca puteti accesa Mongo:
https://cloud.mongodb.com/v2/6aae4267526075fb1eca6a65#/explorer/6aae427e7507fb2340f9aeae/mp
