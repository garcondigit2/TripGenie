# TripGenie — AI-Powered Trip Planner

TripGenie is a full-stack web application concept that helps travellers plan trips using personalized AI-generated itineraries, budget estimates, destination recommendations, and a travel assistant.

> **Week 1 deliverable:** project foundation and planning documents. This repository contains planning artifacts and a starter folder structure; the React, FastAPI, and AI implementation will be developed in later weeks.

## Project goals
- Let users create and manage trips.
- Generate editable day-wise itineraries with an AI service.
- Help users estimate and track travel expenses.
- Provide destination and activity recommendations.
- Offer a conversational travel assistant.

## Proposed technology stack
| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React + Vite | User interface |
| Styling | Tailwind CSS | Responsive design |
| Backend | Python + FastAPI | REST API and application logic |
| Database | PostgreSQL | Persistent application data |
| AI | LLM API through backend | Itinerary and chatbot generation |
| Version control | Git + GitHub | Collaboration and source history |

## Repository structure
```text
TripGenie/
├── frontend/              # React application (Week 2)
├── backend/               # FastAPI application (Week 3 onward)
├── database/
│   └── schema.sql         # Initial relational database design
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── database-design.md
│   ├── wireframes.md
│   └── wireframes/        # Low-fidelity HTML wireframes
├── .env.example
├── .gitignore
└── README.md
```

## Week-by-week plan
1. Planning, requirements, architecture, database design, wireframes, environment and GitHub.
2. React frontend and responsive page layouts.
3. FastAPI setup, PostgreSQL connection, authentication foundation.
4. Trip creation and trip management.
5. AI itinerary generation.
6. AI travel assistant and recommendations.
7. Budget tools, maps and weather integrations.
8. Frontend/backend integration.
9. Testing, validation and security review.
10. Deployment, documentation and final demonstration.

## Getting started
This Week 1 package is documentation-first. To begin implementation in Week 2:
1. Install Node.js LTS, Python 3.10 or newer, PostgreSQL, Git and VS Code.
2. Create the React app inside `frontend/` using Vite.
3. Create the FastAPI app inside `backend/`.
4. Keep API keys in local environment variables; never commit secrets.

## GitHub upload
Extract this ZIP, open the `TripGenie-Week1` folder in VS Code, then run:
```bash
git init
git add .
git commit -m "Add TripGenie Week 1 planning foundation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/TripGenie-AI-Trip-Planner.git
git push -u origin main
```
Replace the remote URL with your own GitHub repository URL. If the GitHub repository already contains a README or other commits, clone it first instead of initializing a separate history.

## Scope and assumptions
- Initial target is a responsive web application.
- AI output must be treated as a suggestion, not verified live travel information.
- Prices, opening hours, transport schedules, and activity availability must be checked against reliable live sources before users rely on them.
- The application will not make bookings or payments in the initial version.
