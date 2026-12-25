# System Architecture — TripGenie

## 1. High-level architecture

```mermaid
flowchart TD
    U[Traveller] --> FE[React + Vite Frontend]
    FE -->|HTTPS REST requests| API[FastAPI Backend]
    API --> AUTH[Authentication and Authorization]
    API --> DB[(PostgreSQL)]
    API --> AI[AI Service Adapter]
    AI --> LLM[External LLM API]
    API --> MAPS[Maps / Places Provider]
    API --> WEATHER[Weather Provider]
    API --> FE
```

## 2. Component responsibilities
| Component | Responsibility |
|---|---|
| React frontend | Forms, navigation, trip dashboard, itinerary display and user interactions |
| FastAPI backend | Validation, authorization, business rules, API endpoints and integration orchestration |
| PostgreSQL | Users, trips, destinations, itineraries, activities, budgets, expenses and chat history |
| AI service adapter | Builds prompts, calls the model provider, validates structured output and handles errors |
| Maps provider | Optional map display, place lookup and route information |
| Weather provider | Optional destination forecast information |

## 3. Typical AI itinerary request flow
1. React submits trip preferences to the backend.
2. FastAPI validates dates, budget, group size and required fields.
3. Backend constructs a prompt from validated preferences.
4. AI provider returns structured itinerary data.
5. Backend validates the response against an expected schema.
6. Backend returns the itinerary to React and, when the user chooses Save, persists it in PostgreSQL.

## 4. Suggested API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/users/me` | Get current user profile |
| POST | `/api/trips` | Create trip |
| GET | `/api/trips` | List current user's trips |
| GET | `/api/trips/{trip_id}` | Get one trip |
| PATCH | `/api/trips/{trip_id}` | Update trip |
| DELETE | `/api/trips/{trip_id}` | Delete trip |
| POST | `/api/trips/{trip_id}/generate-itinerary` | Generate itinerary |
| PUT | `/api/trips/{trip_id}/itinerary` | Save or update itinerary |
| POST | `/api/trips/{trip_id}/expenses` | Add expense |
| POST | `/api/assistant/chat` | Send a travel assistant message |

These are proposed endpoints; implementation details may change as the project develops.

## 5. Security and reliability
- Use HTTPS in production.
- Hash passwords using a suitable password-hashing library.
- Protect private endpoints with authentication and ownership checks.
- Store database credentials and AI provider keys in environment variables.
- Validate and constrain AI output before returning or saving it.
- Apply rate limits to expensive AI endpoints.
- Set request timeouts and handle provider errors.
- Do not expose secrets or internal error traces to the browser.
