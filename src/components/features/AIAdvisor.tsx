"use client";

import { useState, useEffect } from "react";
import { getHealthAnalysis } from "@/app/actions";
import { Medication, VitalSign } from "@/types";

// Props to receive data from parent
interface AIAdvisorProps {
    condition?: string;
    medications?: Medication[];
    recentVitals?: VitalSign[];
}

export default function AIAdvisor({
    condition = "Congestive Heart Failure",
    medications = [],
    recentVitals = []
}: AIAdvisorProps) {
    const [analysis, setAnalysis] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Only analyze if we have data
        if (recentVitals.length > 0) {
            const fetchAnalysis = async () => {
                setLoading(true);
                // Map vitals to match the server action's expected type (string timestamp)
                const mappedVitals = recentVitals.map(v => ({
                    ...v,
                    timestamp: v.timestamp.toISOString(),
                })) as any;

                const result = await getHealthAnalysis(condition, medications as any, mappedVitals);
                setAnalysis(result);
                setLoading(false);
            };
            fetchAnalysis();
        }
    }, [recentVitals, medications, condition]);

    if (!analysis && !loading) return null;

    const getStatusColor = (status: string) => {
        switch (status) {
            case "RED": return "bg-red-500";
            case "YELLOW": return "bg-yellow-500";
            case "GREEN": return "bg-green-500";
            default: return "bg-gray-500";
        }
    };

    return (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg p-6 text-white mb-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center">
                    <span className="mr-2">✨</span> AI Health Advisor
                </h2>
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium">
                    Beta
                </span>
            </div>
            <div className="bg-white/10 rounded-md p-4 backdrop-blur-sm">
                <p className="text-indigo-100 text-sm mb-2">Analysis Status</p>
                <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                        {loading ? (
                            <div className="h-3 w-3 rounded-full bg-white animate-ping"></div>
                        ) : (
                            <div className={`h-3 w-3 rounded-full ${getStatusColor(analysis?.status)}`}></div>
                        )}
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="font-medium truncate">
                            {loading ? "Analyzing vitals..." : analysis?.status === "RED" ? "Health Alert" : "Monitoring Vitals"}
                        </p>
                        <p className="text-sm text-indigo-100 mt-1 break-words">
                            {loading ? "Please wait while we review your recent data." : analysis?.message}
                        </p>
                    </div>
                </div>
            </div>
            {analysis?.reasoning && !loading && (
                <div className="mt-4 text-xs text-indigo-200 bg-black/20 p-2 rounded">
                    <strong>Reasoning:</strong> {analysis.reasoning}
                </div>
            )}
        </div>
    );
}
