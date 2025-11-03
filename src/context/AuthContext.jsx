import React, { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// The base URL for the backend API
const apiBaseUrl = import.meta.env.VITE_SPRING_BASE_URL;

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    // Initialize token from localStorage if it exists
    const [token, setToken] = useState(localStorage.getItem('jwtToken'));
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);

    const login = useCallback(async (username, password) => {
        try {
            const response = await axios.post(`${apiBaseUrl}/api/auth/login`, {
                username,
                password,
            });
            const newToken = response.data.jwt;
            localStorage.setItem('jwtToken', newToken);
            setToken(newToken);
            setIsAuthenticated(true);
            return { success: true };
        } catch (error) {
            console.error("Login failed:", error.response ? error.response.data : error.message);
            return { success: false, message: error.response?.data || "Login failed" };
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('jwtToken');
        setToken(null);
        setIsAuthenticated(false);
    }, []);

    // Axios instance for protected API calls
    const protectedApi = axios.create({
        baseURL: apiBaseUrl,
    });

    // Add a request interceptor to attach the JWT token
    protectedApi.interceptors.request.use(
        config => {
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        error => {
            return Promise.reject(error);
        }
    );

    const value = {
        isAuthenticated,
        token,
        login,
        logout,
        protectedApi,
        API_BASE_URL: apiBaseUrl,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};