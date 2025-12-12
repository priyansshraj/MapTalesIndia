import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, onAuthStateChanged, signOut as firebaseSignOut } from '../firebase';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(firebaseUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const getIdToken = async () => {
        if (!user) return null;
        return await user.getIdToken();
    };

    const requireAuth = (WrappedComponent) => {
        return (props) => {
            const { user, loading } = useAuth();
            if (loading) {
                return <div>Loading...</div>; // Or a spinner component
            }
            if (!user) {
                // Redirect to login or show a message
                return <div>Please log in to view this page.</div>;
            }
            return <WrappedComponent {...props} />;
        };
    };

    const signOut = async () => {
        await firebaseSignOut();
    };

    const value = {
        user,
        loading,
        getIdToken,
        requireAuth,
        signOut,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
