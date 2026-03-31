import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../../admin/service/authService';
import type { ReactNode } from 'react';


type AuthContextType = {
    isAuthenticated: boolean,
    admin: string | null,
    loading: boolean,
    logout: () => Promise<void>
    loginSuccess: (adminRole: string) => void
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [admin, setAdmin] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verifyAdminLoggedIn = async () => {

            try {
                const data = await authService.checkLoggedIn();
                // check by cookie validity
                
                if (!data) {
                    setAdmin(null);
                    setIsAuthenticated(false);
                    return;
                }
                setAdmin(data);
                setIsAuthenticated(true);

            } catch {
                setAdmin(null);
                setIsAuthenticated(false);
            } finally {
                setLoading(false);
            }
        }

        verifyAdminLoggedIn();
    }, [])

    const logout = async () => {
        try {
            await authService.logOut()
        } finally {
            setAdmin(null);
            setIsAuthenticated(false);
        }
    }

    // set state when logged in
    const loginSuccess = (adminRole: string) => {
        setAdmin(adminRole)
        setIsAuthenticated(true)
    }

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                admin,
                loading,
                logout,
                loginSuccess
            }}
        >
            {children}
        </AuthContext.Provider>
    )

}

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }

    return context;
}

