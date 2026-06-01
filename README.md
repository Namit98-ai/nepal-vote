# 🗳️ Nepal e-Vote — Online Voting System

Nepal's secure online voting platform for elections, polls and referendums. Built with Node.js, Express and MongoDB Atlas — fully Vercel ready.

![Status](https://img.shields.io/badge/status-working-brightgreen) ![Vercel](https://img.shields.io/badge/deploy-Vercel-black) ![MongoDB](https://img.shields.io/badge/database-MongoDB-green) ![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

### 🗳️ Voter Portal (`/`)
- Browse active, upcoming and ended elections
- **Vote securely** — one vote per voter per election
- Real-time results with live bar charts
- Voter registration with citizenship number
- **My Votes dashboard** — full voting history
- Nepal-themed UI with 🇳🇵 flag colors

### 🔐 Admin Panel (`/admin`)
- Dashboard with live stats (elections, voters, votes)
- **Live results** for all active elections
- **Create / Edit elections** with candidate builder
- Add candidates with party name, color, photo, bio
- **Activate / End / Delete** elections
- Manage voters — verify/unverify accounts
- Full **vote audit trail** (anonymized)

---

## 🇳🇵 Nepal-Specific Features
- **7 provinces** of Nepal
- **16 districts** preloaded
- Real Nepal political parties (Nepali Congress, CPN-UML, RSP etc.)
- **4 sample elections** — Kathmandu Mayor, Bagmati CM, Student Union, Pokhara Deputy Mayor
- Election types: National, Provincial, Local, Party, Other
- Citizenship number verification

---

## 🚀 Getting Started

```bash
# 1. Clone
git clone https://github.com/Namit98-ai/nepal-vote.git
cd nepal-vote

# 2. Install
npm install

# 3. Configure
cp .env.example .env
# Add your MONGODB_URI in .env

# 4. Run
npm start
```

Open:
- **Voter Portal:** http://localhost:8000
- **Admin Panel:** http://localhost:8000/admin

---

## ☁️ Deploy to Vercel

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add Environment Variables:

| Key | Value |
|-----|-------|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/nepal-vote` |
| `JWT_SECRET` | Any long random string |

4. Click **Deploy** ✅

> Get free MongoDB at [mongodb.com/atlas](https://www.mongodb.com/atlas)

---

## 🔑 Demo Accounts

| Role  | Email                   | Password   |
|-------|-------------------------|------------|
| Admin | admin@vote.gov.np       | admin123   |
| Voter | ram@voter.np            | voter123   |
| Voter | sita@voter.np           | voter123   |

---

## ⚙️ Environment Variables

| Variable       | Required | Description                  |
|----------------|----------|------------------------------|
| `MONGODB_URI`  | ✅ Yes   | MongoDB Atlas connection URI |
| `JWT_SECRET`   | ✅ Yes   | Secret for JWT signing       |
| `PORT`         | No       | Server port (default: 8000)  |

---

## 📡 API Reference

### Auth
| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| POST   | `/api/auth/register` | Register voter           |
| POST   | `/api/auth/login`    | Login → JWT              |
| GET    | `/api/auth/me`       | Current user             |

### Elections (Public)
| Method | Endpoint                      | Description                  |
|--------|-------------------------------|------------------------------|
| GET    | `/api/elections`              | List elections (filter)      |
| GET    | `/api/elections/:id`          | Election detail              |
| GET    | `/api/elections/:id/results`  | Results with winner          |
| GET    | `/api/stats`                  | Portal stats + meta          |

### Voting (Auth required)
| Method | Endpoint                        | Description              |
|--------|---------------------------------|--------------------------|
| POST   | `/api/elections/:id/vote`       | Cast a vote              |
| GET    | `/api/my-votes`                 | My voting history        |
| GET    | `/api/check-voted/:electionId`  | Check if already voted   |

### Admin (Admin JWT)
| Method | Endpoint                          | Description              |
|--------|-----------------------------------|--------------------------|
| GET    | `/api/admin/stats`                | Dashboard stats          |
| GET/POST | `/api/admin/elections`          | List / Create elections  |
| PUT/DELETE | `/api/admin/elections/:id`    | Edit / Delete election   |
| PUT    | `/api/admin/elections/:id/status` | Change status            |
| GET    | `/api/admin/voters`               | All voters               |
| PUT    | `/api/admin/voters/:id/verify`    | Verify/unverify voter    |
| DELETE | `/api/admin/voters/:id`           | Delete voter             |
| GET    | `/api/admin/votes`                | Vote audit trail         |

---

## 🗂️ Project Structure

```
nepal-vote/
├── lib/
│   ├── db.js           # MongoDB connection (Vercel-optimized)
│   └── models.js       # Mongoose models (User, Election, Vote)
├── public/
│   ├── index.html      # Voter portal SPA
│   └── admin/
│       └── index.html  # Admin dashboard SPA
├── server.js           # Express app + all API routes
├── vercel.json         # Vercel deployment config
├── .env.example
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

| Layer      | Tech                              |
|------------|-----------------------------------|
| Backend    | Node.js, Express                  |
| Database   | MongoDB Atlas + Mongoose          |
| Auth       | JWT, bcryptjs                     |
| Frontend   | Vanilla HTML/CSS/JS (2 SPAs)      |
| Deployment | Vercel (serverless-ready)         |

---

## 🔒 Security Features
- One vote per voter per election (enforced at DB level)
- JWT authentication required to vote
- Voter verification system
- Anonymized vote audit trail
- IP address logging for fraud detection

---

## 📄 License

MIT — Made with ❤️ for Nepal 🇳🇵
