# MERN Task Manager

Mini-projet d'initiation à la stack **MERN** : un gestionnaire de tâches qui montre comment
**React**, **Express/Node.js** et **MongoDB (Mongoose)** communiquent entre eux.

## Fonctionnalités

- Afficher les tâches stockées dans MongoDB
- Ajouter une tâche depuis un formulaire React
- API REST Express reliée à MongoDB avec Mongoose

## Technologies

React (Vite) · Node.js · Express.js · MongoDB · Mongoose · dotenv · cors

## Architecture

```
React (5173)  --fetch-->  Express (5001)  --Mongoose-->  MongoDB (27017)
```

```
mern-task-manager/
├── backend/        # API (Node.js, Express, Mongoose)
│   ├── models/Task.js
│   ├── routes/tasks.js
│   └── server.js
└── frontend/       # Application React (Vite)
    └── src/App.jsx
```

## Prérequis

- Node.js 18+
- MongoDB Community Server (en local)

## Installation

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Le terminal doit afficher `MongoDB connecté ✅` puis `Serveur démarré sur http://localhost:5001`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Ouvrir http://localhost:5173.

## API

| Méthode | Route         | Description       |
|---------|---------------|-------------------|
| GET     | /api/health   | État du serveur   |
| GET     | /api/tasks    | Lister les tâches |
| POST    | /api/tasks    | Ajouter une tâche |

## Auteure

Wala Saidi