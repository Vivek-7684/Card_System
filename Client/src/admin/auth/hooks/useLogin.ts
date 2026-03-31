import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../../services/admin/authService';
import type { loginType } from '../schema/loginSchema';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'sonner';

const useLogin = () => {

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);

    const [error, setError] = useState<string | null>(null);

    const { loginSuccess } = useAuth()

    const login = async (values: loginType) => {

        setIsLoading(true)
        setError(null)

        try {
            const data = await authService.login(values)

            loginSuccess(data.role)

            toast.success('Login Successfully!',
                {
                    duration: 3000,
                    description: 'You will redirected to Dashboard',
                });

            setTimeout(() => { navigate('/admin/dashboard') }, 3000);
        }
        catch (err: any) {
            const message = err.response?.data?.message || "Server Error"

            toast.error(message, { duration: 5000 });

            setError(message);
        }
        finally {
            setIsLoading(false);
        }
    }

    return { login, isLoading, error };
}

export default useLogin





