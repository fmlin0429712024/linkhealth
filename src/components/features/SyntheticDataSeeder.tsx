"use client";

import { useState } from "react";
import { seedDataAction } from "@/app/actions";

export default function SyntheticDataSeeder() {
    const [seeding, setSeeding] = useState(false);

    const seedData = async () => {
        setSeeding(true);
        try {
            await seedDataAction();
            alert("Synthetic data seeded! Refreshing...");
            window.location.reload();
        } catch (error) {
            console.error("Seeding failed:", error);
            alert("Seeding failed. Check console.");
        } finally {
            setSeeding(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4">
            <button
                onClick={seedData}
                disabled={seeding}
                className="bg-gray-800 text-white px-4 py-2 rounded-full shadow-lg text-xs hover:bg-gray-700 opacity-50 hover:opacity-100 transition-opacity"
            >
                {seeding ? "Seeding..." : "🛠️ Seed 'Health Alert' Data"}
            </button>
        </div>
    );
}
