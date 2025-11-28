import { VitalSign, VitalSignType } from "@/types";

interface VitalSignLogProps {
    vitals: VitalSign[];
}

const getVitalColor = (type: VitalSignType, value: number) => {
    // Simple logic for demo purposes
    if (type === VitalSignType.OXYGEN_SATURATION && value < 95) return "text-red-600";
    if (type === VitalSignType.SYSTOLIC_BP && value > 130) return "text-yellow-600";
    return "text-gray-900";
};

export default function VitalSignLog({ vitals }: VitalSignLogProps) {
    return (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Recent Vitals
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        Latest tracked health metrics.
                    </p>
                </div>
                <button className="text-sm text-indigo-600 hover:text-indigo-900">
                    + Log New
                </button>
            </div>
            <div className="border-t border-gray-200">
                <ul role="list" className="divide-y divide-gray-200">
                    {vitals.map((vital) => (
                        <li key={vital.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                            <div className="flex items-center justify-between">
                                <div className="text-sm font-medium text-gray-900">
                                    {vital.type.replace("_", " ")}
                                </div>
                                <div className="ml-2 flex-shrink-0 flex text-sm text-gray-500">
                                    {new Date(vital.timestamp).toLocaleString()}
                                </div>
                            </div>
                            <div className="mt-2 sm:flex sm:justify-between">
                                <div className="sm:flex">
                                    <p
                                        className={`flex items-center text-lg font-bold ${getVitalColor(
                                            vital.type,
                                            vital.value
                                        )}`}
                                    >
                                        {vital.value} <span className="text-xs font-normal text-gray-500 ml-1">{vital.unit}</span>
                                    </p>
                                </div>
                                {vital.notes && (
                                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 italic">
                                        "{vital.notes}"
                                    </div>
                                )}
                            </div>
                        </li>
                    ))}
                    {vitals.length === 0 && (
                        <li className="px-4 py-4 sm:px-6 text-center text-gray-500 text-sm">
                            No vitals recorded.
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}
