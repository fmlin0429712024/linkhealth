export interface User {
    uid: string;
    displayName: string;
    email: string;
    condition: string;
    createdAt: Date;
}

export interface Medication {
    id: string;
    userId: string;
    name: string;
    dosage: string;
    frequency: string;
    purpose: string;
    isActive: boolean;
}

export enum VitalSignType {
    WEIGHT = "WEIGHT",
    SYSTOLIC_BP = "SYSTOLIC_BP",
    DIASTOLIC_BP = "DIASTOLIC_BP",
    HEART_RATE = "HEART_RATE",
    OXYGEN_SATURATION = "OXYGEN_SATURATION",
}

export interface VitalSign {
    id: string;
    userId: string;
    type: VitalSignType;
    value: number;
    unit: string;
    timestamp: Date;
    notes?: string;
}
