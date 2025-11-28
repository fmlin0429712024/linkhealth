import { Medication } from "@/types";

interface MedicationListProps {
    medications: Medication[];
}

export default function MedicationList({ medications }: MedicationListProps) {
    return (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Medications
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        Current active prescriptions.
                    </p>
                </div>
                <button className="text-sm text-indigo-600 hover:text-indigo-900">
                    + Add
                </button>
            </div>
            <div className="border-t border-gray-200">
                <ul role="list" className="divide-y divide-gray-200">
                    {medications.map((med) => (
                        <li key={med.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50 flex flex-col sm:block">
                            <div className="flex items-center justify-between mb-2 sm:mb-0">
                                <div className="text-sm font-medium text-indigo-600 truncate text-lg sm:text-sm">
                                    {med.name}
                                </div>
                                <div className="ml-2 flex-shrink-0 flex">
                                    <span
                                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${med.isActive
                                            ? "bg-green-100 text-green-800"
                                            : "bg-red-100 text-red-800"
                                            }`}
                                    >
                                        {med.isActive ? "Active" : "Inactive"}
                                    </span>
                                </div>
                            </div>
                            <div className="mt-1 sm:mt-2 sm:flex sm:justify-between">
                                <div className="sm:flex">
                                    <p className="flex items-center text-sm text-gray-500">
                                        <span className="sm:hidden font-medium mr-1">Dosage:</span>
                                        {med.dosage} • {med.frequency}
                                    </p>
                                </div>
                                <div className="mt-1 flex items-center text-sm text-gray-500 sm:mt-0">
                                    <p>
                                        <span className="sm:hidden font-medium mr-1">Purpose:</span>
                                        {med.purpose}
                                    </p>
                                </div>
                            </div>
                        </li>
                    ))}
                    {medications.length === 0 && (
                        <li className="px-4 py-4 sm:px-6 text-center text-gray-500 text-sm">
                            No medications listed.
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}
