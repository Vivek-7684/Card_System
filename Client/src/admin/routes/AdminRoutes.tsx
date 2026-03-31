import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../../admin/context/AuthContext';
import Login from "../../admin/auth/pages/LoginForm";
import { useAuth } from "../../admin/context/AuthContext";
import { Outlet, Navigate } from 'react-router-dom';
import PanelLayout from '../../admin/layout/PanelLayout';
import Leads from '../../admin/auth/pages/Leads';
import Gallery from '../../admin/auth/pages/Gallery';
import Dashboard from '../../admin/auth/pages/Dashboard';

const Spinner = () => (
    <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
)

const ProtectedRoute = () => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) return <Spinner />

    return isAuthenticated
        ? <Outlet />
        : <Navigate to="/admin" replace />
}

const AdminRoutes = () => {
    return (
        <AuthProvider> {/* Admin Routes */}
            <Routes>

                {/* Public */}
                <Route index element={<Login />} />

                {/* Protected Admin Routes*/}
                <Route element={<ProtectedRoute />}>
                    <Route element={<PanelLayout />}>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="leads" element={<Leads />} />
                        <Route path="media" element={<Gallery />} />
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/admin" replace />} />

            </Routes>
        </AuthProvider>
    )
}

export default AdminRoutes; 
