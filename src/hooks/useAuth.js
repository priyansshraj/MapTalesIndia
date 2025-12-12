import { useContext, createContext } from "react";

// Create the context
export const AuthContext = createContext(null);

// Export the custom hook
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
