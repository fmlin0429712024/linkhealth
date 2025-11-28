"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function Navbar() {
    const { user, signOut } = useAuth();

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:justify-between md:h-16 py-4 md:py-0">
                    <div className="flex justify-center md:justify-start mb-4 md:mb-0">
                        <div className="flex-shrink-0 flex items-center">
                            <Link href="/" className="text-2xl font-bold text-indigo-600">
                                LinkHealth
                            </Link>
                        </div>
                    </div>
                    <div className="flex justify-center md:items-center">
                        {user ? (
                            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
                                <span className="text-gray-700 text-sm">
                                    {user.email}
                                </span>
                                <button
                                    onClick={signOut}
                                    className="text-sm text-gray-500 hover:text-gray-900 border border-gray-300 md:border-0 px-3 py-1 rounded-md"
                                >
                                    Sign out
                                </button>
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="text-sm text-indigo-600 hover:text-indigo-500"
                            >
                                Sign in
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
