import React, { useState, useEffect } from "react";
import { auth, signInWithGooglePopup, signOut } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { AuthContext } from "../hooks/useAuth";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const loginWithGoogle = async () => {
        try {
            const result = await signInWithGooglePopup();
            setUser(result.user);
        } catch (error) {
            console.error("Google login error:", error);
        }
    };

    const logout = async () => {
        try {
            await signOut();
            setUser(null);
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    const value = {
        user,
        loading,
        loginWithGoogle,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
