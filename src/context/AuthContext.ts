import React, {createContext,useContext,useEffect,useState,ReactNode} from 'react';
import * as SecureStorage from 'expo-secure-store';
import { User, LoginData, SignupData } from '../types/auth';
import { authApi } from '../services/api';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (data: LoginData) => Promise<void>;
    signup: (data: SignupData) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkLogin();
    }, []);

    async function checkLogin() {

        try {
            const token = await SecureStorage.getItemAsync('token');

            if (token) {
                const response = await authApi.getProfile(token);
                setUser(response.user);
            }

        } catch (error) {
            await SecureStorage.deleteItemAsync('token');

        } finally {
            setLoading(false);
        }
    }

    async function login(data: LoginData) {
        const response = await authApi.login(data);
        await SecureStorage.setItemAsync('token', response.token);
        setUser(response.user);
    }

    async function signup(data: SignupData) {
        const response = await authApi.signup(data);
        await SecureStorage.setItemAsync('token', response.token);
        setUser(response.user);
    }

    async function logout() {
        await SecureStorage.deleteItemAsync('token');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );

    export function useAuth(){
        const context = useContext(AuthContext);

        if (!context){
            throw new Error('useAuth must be used inside AuthProvider');
        }

        return context;

    }