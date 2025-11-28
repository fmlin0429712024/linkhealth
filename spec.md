# LinkHealth Specification

## 1. Data Schema (Firebase Data Connect / PostgreSQL)

We will use a relational schema defined via Firebase Data Connect.

### Tables

#### `User`
*   `uid` (Primary Key, String): Firebase Auth ID
*   `displayName` (String)
*   `email` (String)
*   `condition` (String): Primary chronic condition (e.g., "Congestive Heart Failure")
*   `createdAt` (Timestamp)

#### `Medication`
*   `id` (Primary Key, UUID)
*   `userId` (Foreign Key -> User.uid)
*   `name` (String): e.g., "Lisinopril"
*   `dosage` (String): e.g., "10mg"
*   `frequency` (String): e.g., "Once daily"
*   `purpose` (String): e.g., "Blood Pressure control"
*   `isActive` (Boolean)

#### `VitalSign`
*   `id` (Primary Key, UUID)
*   `userId` (Foreign Key -> User.uid)
*   `type` (Enum): 'WEIGHT', 'SYSTOLIC_BP', 'DIASTOLIC_BP', 'HEART_RATE', 'OXYGEN_SATURATION'
*   `value` (Float)
*   `unit` (String): e.g., 'lbs', 'mmHg', 'bpm', '%'
*   `timestamp` (Timestamp)
*   `notes` (String, Optional)

---

## 2. Feature: The AI Advisor

**Goal:** Provide actionable health insights by correlating recent vital signs with the patient's medication regimen.

**Workflow:**
1.  **Trigger:** User logs a new vital sign (or daily summary trigger).
2.  **Context Retrieval:**
    *   Fetch recent `VitalSign` logs (last 7 days).
    *   Fetch active `Medication` list.
    *   Fetch `User` profile (condition).
3.  **Analysis (Genkit):**
    *   Prompt the LLM to act as a "Medical Assistant".
    *   Input: "Patient with [Condition] taking [Medications]. Recent vitals: [Vitals Log]."
    *   Task: Identify trends, potential side effects, or warning signs.
4.  **Output:**
    *   **Status:** Green (Stable), Yellow (Caution), Red (Alert).
    *   **Message:** Natural language explanation (e.g., "Your weight has increased by 3 lbs in 2 days. This could indicate fluid retention. Please contact your provider.").

---

## 3. Synthetic Data: "The Health Alert" Scenario

### Persona: Martha Reynolds
*   **Age:** 68
*   **Condition:** Congestive Heart Failure (CHF)
*   **Background:** Martha manages her CHF at home. She needs to watch her weight closely (fluid retention) and blood pressure.

### Medical Logic (CHF Context)
*   **Risk:** Rapid weight gain (>2-3 lbs in a few days) is a sign of fluid retention (edema), worsening heart failure.
*   **Vitals:** BP might be elevated or low (depending on cardiac output), but weight is the key indicator here. Shortness of breath (reported in notes) accompanies it.

### Synthetic Data Set

#### User Profile
```json
{
  "uid": "martha-reynolds-001",
  "displayName": "Martha Reynolds",
  "email": "martha.r@example.com",
  "condition": "Congestive Heart Failure (NYHA Class II)"
}
```

#### Medications
| Name | Dosage | Frequency | Purpose |
| :--- | :--- | :--- | :--- |
| **Lisinopril** | 20mg | 1x Daily | ACE Inhibitor (BP & Heart strain) |
| **Furosemide (Lasix)** | 40mg | 1x Daily | Diuretic (Fluid control) |
| **Carvedilol** | 12.5mg | 2x Daily | Beta-blocker (Heart rate control) |

#### Vital Signs Log (Last 3 Days - The "Alert" Trend)

**Day 1 (Baseline - Stable)**
*   08:00 AM - **Weight:** 165.0 lbs
*   08:05 AM - **BP:** 120/78 mmHg
*   08:05 AM - **HR:** 72 bpm

**Day 2 (Slight Increase)**
*   08:00 AM - **Weight:** 166.5 lbs (+1.5 lbs)
*   08:05 AM - **BP:** 125/82 mmHg
*   08:05 AM - **HR:** 75 bpm
*   *Note:* "Ate a salty dinner last night."

**Day 3 (The Alert - Today)**
*   08:00 AM - **Weight:** 168.8 lbs (+3.8 lbs total - **DANGER ZONE**)
*   08:05 AM - **BP:** 135/88 mmHg (Elevated)
*   08:05 AM - **HR:** 82 bpm
*   08:10 AM - **O2 Sat:** 94% (Slightly lower than usual 97%)
*   *Note:* "Feeling a bit short of breath when walking to the kitchen."

### Expected AI Analysis Result
*   **Status:** 🔴 **RED (Health Alert)**
*   **Reasoning:** "Martha, your weight has increased by 3.8 lbs in the last 48 hours. Combined with your reported shortness of breath and slightly lower oxygen levels, this strongly suggests fluid retention. This is a common warning sign for CHF."
*   **Action:** "Please contact your cardiologist immediately or go to urgent care. Do not wait."
