import { genkit, z } from "genkit";
import { googleAI, gemini15Flash } from "@genkit-ai/googleai";

const ai = genkit({
    plugins: [googleAI()],
    model: gemini15Flash,
});

const VitalSignSchema = z.object({
    type: z.string(),
    value: z.number(),
    unit: z.string(),
    timestamp: z.string(),
    notes: z.string().optional(),
});

const MedicationSchema = z.object({
    name: z.string(),
    dosage: z.string(),
    frequency: z.string(),
    purpose: z.string(),
});

const AnalysisInputSchema = z.object({
    condition: z.string(),
    medications: z.array(MedicationSchema),
    recentVitals: z.array(VitalSignSchema),
});

const AnalysisOutputSchema = z.object({
    status: z.enum(["GREEN", "YELLOW", "RED"]),
    message: z.string(),
    reasoning: z.string(),
});

export const analyzeHealthTrends = ai.defineFlow(
    {
        name: "analyzeHealthTrends",
        inputSchema: AnalysisInputSchema,
        outputSchema: AnalysisOutputSchema,
    },
    async (input) => {
        const { condition, medications, recentVitals } = input;

        const prompt = `
      You are a Medical Assistant AI for a patient with ${condition}.
      
      Current Medications:
      ${medications.map((m) => `- ${m.name} (${m.dosage}, ${m.frequency}): ${m.purpose}`).join("\n")}
      
      Recent Vitals (Last 7 days):
      ${recentVitals.map((v) => `- ${v.timestamp}: ${v.type} = ${v.value} ${v.unit} (${v.notes || "No notes"})`).join("\n")}
      
      Task: Analyze the recent vitals against the patient's condition and medications. 
      Look for trends, potential side effects, or warning signs (e.g., fluid retention in Heart Failure).
      
      Output a status (GREEN=Stable, YELLOW=Caution, RED=Alert) and a natural language message for the patient.
    `;

        const result = await ai.generate({
            prompt: prompt,
            output: { schema: AnalysisOutputSchema },
        });

        if (!result.output) {
            throw new Error("Failed to generate analysis");
        }

        return result.output;
    }
);
