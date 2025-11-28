"use client";

"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User, signOut as firebaseSignOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    signIn: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    signInWithGoogle: () => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    signIn: async () => { },
    register: async () => { },
    signInWithGoogle: async () => { },
    signOut: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    // Initialize as null to show Login page first
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const mockUser = (name: string, email: string) => ({
        uid: "mock-user-" + Math.random().toString(36).substr(2, 9),
        displayName: name,
        email: email,
        emailVerified: true,
        isAnonymous: false,
        metadata: {},
        providerData: [],
        refreshToken: "",
        tenantId: null,
        delete: async () => { },
        getIdToken: async () => "",
        getIdTokenResult: async () => ({} as any),
        reload: async () => { },
        toJSON: () => ({}),
        phoneNumber: null,
        photoURL: null,
    } as unknown as User);

    const signIn = async (email: string, password: string) => {
        // MOCK LOGIN
        if (email === "martha.r@example.com" && password === "password") {
            setUser(mockUser("Martha Reynolds", "martha.r@example.com"));
            router.push("/");
        } else {
            throw new Error("Invalid demo credentials");
        }
    };

    const register = async (name: string, email: string, password: string) => {
        // MOCK REGISTER
        console.log("Registering:", name, email);
        setUser(mockUser(name, email));
        router.push("/");
    };

    const signInWithGoogle = async () => {
        // MOCK GOOGLE SIGN IN
        console.log("Signing in with Google");
        setUser(mockUser("Google User", "google.user@example.com"));
        router.push("/");
    };

    const signOut = async () => {
        setUser(null);
        router.push("/login");
    };

    return (
        <AuthContext.Provider value={{ user, loading, signIn, register, signInWithGoogle, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};
