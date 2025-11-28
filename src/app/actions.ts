"use server";

import { upsertUser, upsertMedication, upsertVitalSign, User, Medication, VitalSign } from "@/lib/dataconnect";
import { analyzeHealthTrends } from "@/genkit";

export async function seedDataAction() {
    console.log("Starting Seed Data Action...");

    // 1. Seed User (Martha Reynolds)
    const user: User = {
        uid: "martha-reynolds-001",
        displayName: "Martha Reynolds",
        email: "martha.r@example.com",
        condition: "Congestive Heart Failure (NYHA Class II)",
    };
    await upsertUser(user);

    // 2. Seed Medications
    const medications: Medication[] = [
        { userId: user.uid, name: "Lisinopril", dosage: "20mg", frequency: "1x Daily", purpose: "ACE Inhibitor", isActive: true },
        { userId: user.uid, name: "Furosemide (Lasix)", dosage: "40mg", frequency: "1x Daily", purpose: "Diuretic", isActive: true },
        { userId: user.uid, name: "Carvedilol", dosage: "12.5mg", frequency: "2x Daily", purpose: "Beta-blocker", isActive: true },
    ];

    for (const med of medications) {
        await upsertMedication(med);
    }

    // 3. Seed Vitals (The "Alert" Trend)
    const now = new Date();
    const day1 = new Date(now.getTime() - 48 * 60 * 60 * 1000); // 2 days ago
    const day2 = new Date(now.getTime() - 24 * 60 * 60 * 1000); // Yesterday
    const day3 = now; // Today

    const vitals: VitalSign[] = [
        // Day 1
        { userId: user.uid, type: "WEIGHT", value: 165.0, unit: "lbs", timestamp: day1.toISOString() },
        { userId: user.uid, type: "SYSTOLIC_BP", value: 120, unit: "mmHg", timestamp: day1.toISOString() },
        { userId: user.uid, type: "DIASTOLIC_BP", value: 78, unit: "mmHg", timestamp: day1.toISOString() },
        { userId: user.uid, type: "HEART_RATE", value: 72, unit: "bpm", timestamp: day1.toISOString() },

        // Day 2
        { userId: user.uid, type: "WEIGHT", value: 166.5, unit: "lbs", timestamp: day2.toISOString(), notes: "Ate a salty dinner last night." },
        { userId: user.uid, type: "SYSTOLIC_BP", value: 125, unit: "mmHg", timestamp: day2.toISOString() },
        { userId: user.uid, type: "DIASTOLIC_BP", value: 82, unit: "mmHg", timestamp: day2.toISOString() },
        { userId: user.uid, type: "HEART_RATE", value: 75, unit: "bpm", timestamp: day2.toISOString() },

        // Day 3 (Alert)
        { userId: user.uid, type: "WEIGHT", value: 168.8, unit: "lbs", timestamp: day3.toISOString() },
        { userId: user.uid, type: "SYSTOLIC_BP", value: 135, unit: "mmHg", timestamp: day3.toISOString() },
        { userId: user.uid, type: "DIASTOLIC_BP", value: 88, unit: "mmHg", timestamp: day3.toISOString() },
        { userId: user.uid, type: "HEART_RATE", value: 82, unit: "bpm", timestamp: day3.toISOString() },
        { userId: user.uid, type: "OXYGEN_SATURATION", value: 94, unit: "%", timestamp: day3.toISOString(), notes: "Feeling a bit short of breath when walking to the kitchen." },
    ];

    for (const vital of vitals) {
        await upsertVitalSign(vital);
    }

    return { success: true, message: "Seeded Martha Reynolds data successfully." };
}

export async function getHealthAnalysis(
    condition: string,
    medications: Medication[],
    recentVitals: VitalSign[]
) {
    try {
        const result = await analyzeHealthTrends({
            condition,
            medications,
            recentVitals: recentVitals.map(v => ({
                ...v,
                timestamp: v.timestamp || new Date().toISOString()
            })),
        });

        return result;
    } catch (error) {
        console.error("AI Analysis Failed:", error);
        return {
            status: "YELLOW",
            message: "AI Advisor is currently unavailable. Please check back later.",
            reasoning: "Service error.",
        };
    }
}
