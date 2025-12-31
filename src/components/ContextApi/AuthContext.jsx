import React, { createContext, useContext, useState, useMemo } from "react";
import PropTypes from "prop-types";

// Create AuthContext
const AuthContext = createContext();

// AuthProvider component to provide auth state
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(false);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        setUser(null);
    };

    const value = useMemo(() => ({ user, login, logout }), [user]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Add prop validation for AuthProvider
AuthProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

// Custom hook to use the AuthContext
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);