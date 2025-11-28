# LinkHealth Constitution

## 1. Mission
To build a personal health portal for chronic patients that empowers them to manage their condition through data tracking and AI-driven insights.
**Note:** This is an MVP. HIPAA compliance is explicitly out of scope for this phase.

## 2. The Golden Rule
**Full Stack TypeScript ONLY.**
*   We use TypeScript for everything: Frontend, Backend, Database definitions, and AI logic.
*   **No Python.** All AI interactions must be handled via TypeScript SDKs (e.g., Firebase Genkit).

## 3. Technology Stack

### Core Framework
*   **Framework:** Next.js 15 (App Router)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS

### Backend & Infrastructure (Firebase)
*   **Hosting:** Firebase App Hosting (Next.js native support)
*   **Database:** Firebase Data Connect (Managed PostgreSQL)
*   **Auth:** Firebase Authentication
*   **AI:** Firebase Genkit

### Development Standards
*   **Strict Mode:** TypeScript strict mode enabled.
*   **Linting:** ESLint with standard Next.js config.
*   **Formatting:** Prettier.
