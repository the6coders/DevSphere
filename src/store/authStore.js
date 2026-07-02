import { create } from 'zustand';
import axios from 'axios';


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const useAuthStore = create((set) => ({
    user: null,
    loading: false,
    error: null,

    // register a new user
    register: async (name, email, password) => {
        set({ loading: true, error: null });
        try {
            const response = await axios.post(`${API_BASE_URL}/api/auth/register`, {
                name,
                email,
                password,
            });
            set({ user: response.data, loading: false });
            return { success: true, data: response.data };
        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Registration failed';
            set({ error: errorMsg, loading: false });
            return { success: false, message: errorMsg };
        }
    },
    login: async (email, password) => {
        set({ loading: true, error: null });
        try {
            const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
                email,
                password,
            });
            //save to local storage for persistence
            localStorage.setItem('token', response.data.token);

            set({ user: response.data, loading: false });
            return { success: true, data: response.data };
        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Login failed';
            set({ error: errorMsg, loading: false });
            return { success: false, message: errorMsg };
        }
    },
    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, loading: false, error: null });
    }
}));
