# Database Design — TripGenie

## 1. Initial entities
- `users`: account and profile information.
- `destinations`: destination reference data.
- `trips`: a user's planned trip.
- `itineraries`: itinerary container associated with a trip.
- `activities`: scheduled items within an itinerary.
- `budgets`: estimated budget summary for a trip.
- `expenses`: actual expenses recorded by a user.
- `reviews`: optional destination feedback.
- `chat_history`: messages exchanged with the assistant.
- `saved_destinations`: destinations bookmarked by users.

## 2. Entity relationship diagram

```mermaid
erDiagram
    USERS ||--o{ TRIPS : creates
    DESTINATIONS ||--o{ TRIPS : selected_for
    TRIPS ||--o| ITINERARIES : has
    ITINERARIES ||--o{ ACTIVITIES : contains
    TRIPS ||--o| BUDGETS : has
    TRIPS ||--o{ EXPENSES : records
    USERS ||--o{ REVIEWS : writes
    USERS ||--o{ CHAT_HISTORY : owns
    USERS ||--o{ SAVED_DESTINATIONS : saves
    DESTINATIONS ||--o{ REVIEWS : receives
    DESTINATIONS ||--o{ SAVED_DESTINATIONS : bookmarked
```

## 3. Design notes
- Use generated primary keys.
- Use foreign keys to preserve relationships.
- Store monetary amounts as `NUMERIC`, not floating-point values.
- Store dates as `DATE` and timestamps as `TIMESTAMPTZ`.
- Store AI-generated itinerary content in normalized itinerary/activity records where practical.
- Consider a JSONB field for flexible provider metadata, but keep core searchable fields in normal columns.
- Add indexes for common lookups such as user trips and trip activities.
- Enforce user ownership in backend queries, not only in the frontend.

See `../database/schema.sql` for an initial PostgreSQL schema. Review and adapt it before production use.
