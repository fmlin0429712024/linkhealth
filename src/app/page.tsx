"use client";

import Navbar from "@/components/ui/Navbar";
import MedicationList from "@/components/features/MedicationList";
import VitalSignLog from "@/components/features/VitalSignLog";
import AIAdvisor from "@/components/features/AIAdvisor";
import SyntheticDataSeeder from "@/components/features/SyntheticDataSeeder";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Medication, VitalSign, VitalSignType } from "@/types";

// Dummy Data for Initial Render (matching Spec)
const DUMMY_MEDS: Medication[] = [
    {
        id: "1",
        userId: "demo",
        name: "Lisinopril",
        dosage: "20mg",
        frequency: "1x Daily",
        purpose: "ACE Inhibitor",
        isActive: true,
    },
    {
        id: "2",
        userId: "demo",
        name: "Furosemide",
        dosage: "40mg",
        frequency: "1x Daily",
        purpose: "Diuretic",
        isActive: true,
    },
];

const DUMMY_VITALS: VitalSign[] = [
    {
        id: "v1",
        userId: "demo",
        type: VitalSignType.WEIGHT,
        value: 168.8,
        unit: "lbs",
        timestamp: new Date(),
        notes: "Feeling short of breath",
    },
    {
        id: "v2",
        userId: "demo",
        type: VitalSignType.SYSTOLIC_BP,
        value: 135,
        unit: "mmHg",
        timestamp: new Date(),
    },
];

export default function Home() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [meds, setMeds] = useState<Medication[]>(DUMMY_MEDS);
    const [vitals, setVitals] = useState<VitalSign[]>(DUMMY_VITALS);

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column: Profile & Advisor */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white shadow rounded-lg p-6">
                                <h1 className="text-2xl font-bold text-gray-900">
                                    Welcome back, {user.displayName || user.email}
                                </h1>
                                <p className="text-gray-500">
                                    Managing: <span className="font-medium text-gray-900">Congestive Heart Failure</span>
                                </p>
                            </div>

                            <AIAdvisor
                                condition="Congestive Heart Failure"
                                medications={meds}
                                recentVitals={vitals}
                            />

                            <VitalSignLog vitals={vitals} />
                        </div>

                        {/* Right Column: Medications & Actions */}
                        <div className="space-y-6">
                            <MedicationList medications={meds} />

                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                                <div className="space-y-3">
                                    <button className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                                        Log Vitals
                                    </button>
                                    <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                        Update Medications
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <SyntheticDataSeeder />
        </div>
    );
}
