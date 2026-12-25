# Product Requirements — TripGenie

## 1. Project summary
**Name:** TripGenie — AI-Powered Trip Planner  
**Type:** Full-stack web application with AI-assisted planning  
**Primary users:** Individuals, families, and groups planning leisure trips.

TripGenie collects a traveller's destination, dates, starting location, group size, budget, interests, and preferred travel style. It uses these preferences to create an editable itinerary and provides tools to manage the trip.

## 2. Objectives
1. Simplify the process of planning a trip.
2. Generate personalized day-wise itinerary suggestions.
3. Help users create and monitor a travel budget.
4. Make trip plans easy to save, edit, and revisit.
5. Provide a travel-focused conversational assistant.

## 3. User roles
### Registered traveller
- Create an account and sign in.
- Manage profile and travel preferences.
- Create, view, edit, and delete personal trips.
- Generate an AI itinerary from trip preferences.
- Edit, save, and mark itinerary activities as complete.
- Record estimated and actual expenses.
- Save favourite destinations.
- Ask the AI assistant travel-related questions.

### Administrator (future scope)
- Manage destination reference data.
- Review reported content.
- Monitor service health and usage.

## 4. Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | User can register and sign in securely. | Must |
| FR-02 | User can view and update their profile. | Should |
| FR-03 | User can search or select a destination. | Must |
| FR-04 | User can create a trip with dates, origin, group size, budget, interests and travel style. | Must |
| FR-05 | User can view, edit and delete their own trips. | Must |
| FR-06 | System can request an itinerary from an AI service using trip preferences. | Must |
| FR-07 | User can review, edit and save generated itinerary days and activities. | Must |
| FR-08 | User can view estimated costs by category. | Must |
| FR-09 | User can record actual expenses. | Should |
| FR-10 | User can ask travel questions through an AI chat interface. | Should |
| FR-11 | System can show destination and activity recommendations. | Should |
| FR-12 | User can save favourite destinations. | Could |
| FR-13 | System can display map and weather information using external services. | Could |

## 5. AI requirements
- Generate structured, machine-readable itinerary data.
- Consider destination, dates, budget, group size, interests, pace and travel style.
- Include a short explanation for recommendations.
- Allow regeneration and manual editing.
- Avoid claiming that prices, opening hours, weather, transport or availability are live-verified unless a trusted live data source has been checked.
- Handle incomplete, invalid, or unavailable AI responses gracefully.
- Keep provider API keys on the backend, never in browser code.

## 6. Non-functional requirements
- Responsive layout for desktop, tablet and mobile.
- Passwords must be securely hashed; authentication must be implemented using established security practices.
- Users must only access their own private trips and chat history.
- Validate input on both frontend and backend.
- Store secrets in environment variables.
- Provide clear loading, empty, success and error states.
- Keep AI output structured and validate it before saving.
- Record appropriate timestamps for created and updated records.

## 7. Out of scope for the first release
- Booking flights, hotels, or activities.
- Processing payments.
- Guaranteed real-time price or availability information.
- Native Android/iOS applications.
- Social networking and public trip sharing.

## 8. Acceptance criteria for the first release
- A user can register and sign in.
- A user can create and manage a trip.
- A user can submit trip preferences and receive a structured itinerary.
- A user can edit and save the itinerary.
- A user can view a budget estimate and record expenses.
- The application provides clear error messages when the AI or an external API is unavailable.
- The deployed application works on desktop and mobile screen sizes.

## 9. Key user journey
1. Visitor opens TripGenie and registers or signs in.
2. User opens the trip planner.
3. User enters destination, origin, dates, travellers, budget, interests and travel style.
4. Backend validates the request and asks the AI service for a structured itinerary.
5. User reviews the generated plan and edits activities if needed.
6. User saves the trip and later tracks expenses or asks the assistant follow-up questions.
