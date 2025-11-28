# LinkHealth Implementation Plan

**Firebase Project:** `linkhealth-care-2024`
**Region:** `us-central1`

## 1. Architecture Overview

### Modern Firebase Stack
We will build a "Coupled" architecture where the Frontend and Backend logic coexist in a single Next.js repository.
*   **Frontend:** Next.js 15 (App Router) for the UI.
*   **Backend:** Next.js Server Actions for API logic, interacting with Firebase services.
*   **Database:** Firebase Data Connect (PostgreSQL) for structured, relational data.
*   **AI:** Firebase Genkit (running as a server-side library within Next.js) for health analysis.
*   **Hosting:** Firebase App Hosting, which natively builds and deploys the Next.js app.

### Deployment Strategy
*   **Monorepo-style:** All code resides in `c:/Temp/linkhealth-portal`.
*   **Build:** `npm run build` generates the standalone Next.js app.
*   **Runtime:** App Hosting manages the Node.js environment, automatically handling the Genkit flows and Data Connect SDKs.

## 2. Data Modeling Strategy (Data Connect)

We will define the schema in `dataconnect/schema.gql`.

### Tables & Relationships

#### `User`
*   **Columns:** `uid` (PK), `displayName`, `email`, `condition`, `createdAt`.
*   **Relationships:**
    *   1:Many -> `Medication`
    *   1:Many -> `VitalSign`

#### `Medication`
*   **Columns:** `id` (PK), `userId` (FK), `name`, `dosage`, `frequency`, `purpose`, `isActive`.
*   **Relationship:** Belongs to `User`.

#### `VitalSign`
*   **Columns:** `id` (PK), `userId` (FK), `type` (Enum), `value` (Float), `unit`, `timestamp`, `notes`.
*   **Relationship:** Belongs to `User`.

### Validation for "Health Alert"
*   The `VitalSign` table includes `timestamp` and `value`, allowing us to query "Last 3 days of Weight" to detect the +3.8 lbs increase defined in the spec.
*   The `Medication` table allows active filtering (`isActive: true`) to ensure the AI only considers current meds.

## 3. Component Design

### Key Pages (App Router)
*   `/login`: Simple Email/Password form.
*   `/dashboard` (Protected): The main view containing all widgets.

### Reusable Components
*   `Navbar`: User identity and Sign Out.
*   `MedicationList`: Card displaying active meds with "Active" badges.
*   `VitalSignLog`: List view of recent vitals with color-coded values (e.g., Red for high BP).
*   `AIAdvisor`: The "Hero" component.
    *   **State:** Idle, Analyzing, Result (Green/Yellow/Red).
    *   **Props:** Receives `analysis` object.

### Server Actions (`src/app/actions.ts`)
*   `seedDataAction()`: **Critical for MVP.** Deletes existing data for the user and inserts the "Martha Reynolds" dataset (User, Meds, Vitals).
*   `analyzeHealthAction()`:
    1.  Fetches User's Condition, Active Meds, and Recent Vitals (Last 7 Days) via Data Connect SDK.
    2.  Calls the Genkit Flow.
    3.  Returns the structured analysis.

## 4. AI Integration Plan (Genkit)

### Instantiation
*   **Singleton:** Initialize Genkit in `src/genkit/index.ts` to avoid cold-start overheads where possible, though Next.js serverless nature handles this per-request mostly.
*   **Model:** `gemini-1.5-flash` (Fast, low latency).

### Structured Output (Zod Schema)
We will enforce this schema for the LLM response:
```typescript
z.object({
  status: z.enum(["GREEN", "YELLOW", "RED"]),
  message: z.string().describe("Natural language advice for the patient"),
  reasoning: z.string().describe("Medical reasoning for the status"),
})
```

## 5. Step-by-Step Implementation Phases

### Phase 1: Scaffold & Database
1.  **Init:** Create Next.js 15 app + Tailwind.
2.  **Config:** Setup `firebase.json`, `.firebaserc`.
3.  **Data Connect:**
    *   Write `schema.gql`.
    *   Generate SDK (`npm run build` triggers generation).
4.  **Seeding:** Implement `seedDataAction` to populate PostgreSQL with the "Health Alert" scenario.

### Phase 2: Core UI
1.  **Auth:** Implement `AuthContext` and Login page.
2.  **Dashboard:** Build the layout.
3.  **Components:** Build `MedicationList` and `VitalSignLog` to display the seeded data.

### Phase 3: AI Wiring
1.  **Genkit:** Define the `analyzeHealthTrends` flow.
2.  **Integration:** Create `AIAdvisor` component.
3.  **Wiring:** Connect the "Analyze" button (or auto-trigger) to `analyzeHealthAction`.
4.  **Verification:** Run the app, seed data, and verify the "Red Alert" appears.
