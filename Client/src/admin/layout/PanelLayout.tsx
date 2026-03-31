import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LayoutDashboard, Images, PenLine, Users, LogOut, Menu, X } from 'lucide-react'
import FunLanddLogo from '../../../public/FunLandd_Logo.png'
import userProfile from '../../../public/assets/userProfile.png'

const NAV_ITEMS = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/leads',     label: 'Leads',     icon: Users },
    { to: '/admin/media',     label: 'Media',     icon: Images },
    { to: '/admin/blog',      label: 'Blog',      icon: PenLine },
]

const PanelLayout = () => {
    const { logout } = useAuth()
    const navigate   = useNavigate()

    const [sidebarOpen, setSidebarOpen] = useState(true)

    const handleLogout = async () => {
        await logout()
        navigate('/admin')
    }

    return (
        <div className="min-h-screen flex bg-gray-50">

            {/* ── DESKTOP SIDEBAR ── */}
            <aside className={`
                hidden md:flex fixed left-0 top-0 h-full
                bg-gradient-to-b from-[#3794E6] to-[#8E5EEE]
                flex-col py-5 z-50
                transition-all duration-300 overflow-hidden
                ${sidebarOpen ? 'w-[220px] items-start' : 'w-[82px] items-center'}
            `}>
                {/* Logo */}
                <div className={`flex items-center mb-10 ${sidebarOpen ? 'px-5 gap-3' : ''}`}>
                    <img
                        src={FunLanddLogo}
                        alt="Logo"
                        className="w-15 h-15 object-contain"
                    />
                   
                </div>

                {/* Nav Links */}
                <nav className={`flex flex-col gap-1 w-full ${sidebarOpen ? 'px-3' : 'px-2'}`}>
                    {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            title={!sidebarOpen ? label : undefined}   // tooltip only when collapsed
                            className={({ isActive }) => `
                                group relative flex items-center gap-3
                                ${sidebarOpen ? 'px-4 py-2.5' : 'w-full aspect-square justify-center'}
                                rounded-xl transition-all
                                ${isActive
                                    ? 'bg-white/25 text-white'
                                    : 'text-white/60 hover:bg-white/15 hover:text-white'}
                            `}
                        >
                            <Icon size={20} strokeWidth={1.8} className="shrink-0" />

                            {sidebarOpen && (
                                <span className="text-[13.5px] font-medium whitespace-nowrap">
                                    {label}
                                </span>
                            )}

                            {/* Tooltip — only shown in collapsed state */}
                            {!sidebarOpen && (
                                <span className="
                                    absolute left-full ml-3
                                    px-2.5 py-1.5 rounded-lg
                                    bg-gray-900 text-white text-xs whitespace-nowrap
                                    opacity-0 group-hover:opacity-100
                                    transition-opacity pointer-events-none z-50
                                ">
                                    {label}
                                </span>
                            )}
                        </NavLink>
                    ))}
                </nav>
            </aside>


            {/* ── MOBILE BACKDROP ── */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="md:hidden fixed inset-0 bg-black/40 z-40"
                />
            )}

            {/* ── MOBILE DRAWER ── */}
            <aside className={`
                md:hidden fixed left-0 top-0 h-full w-60
                bg-gradient-to-b from-[#3794E6] to-[#8E5EEE]
                flex flex-col py-5 z-50
                transition-transform duration-300
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="flex items-center justify-between px-4 mb-8">
                    <img src={FunLanddLogo} alt="Logo" className="w-9 h-9 object-contain" />
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="text-white/70 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex flex-col gap-1 px-3">
                    {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-4 py-2.5 rounded-xl
                                text-[13.5px] font-medium transition-all
                                ${isActive
                                    ? 'bg-white/25 text-white'
                                    : 'text-white/70 hover:bg-white/15 hover:text-white'}
                            `}
                        >
                            <Icon size={18} strokeWidth={1.8} />
                            {label}
                        </NavLink>
                    ))}
                </nav>
            </aside>


            {/* ── MAIN AREA ── */}
        
            <div className={`
                flex flex-col flex-1 transition-all duration-300
                ${sidebarOpen ? 'md:ml-[220px]' : 'md:ml-[82px]'}
            `}>

                {/* Topbar */}
                
                <header className={`
                    fixed top-0 right-0 h-[60px] bg-white border-b border-gray-100
                    flex items-center justify-between px-4 sm:px-6 z-30
                    transition-all duration-300
                    left-0 ${sidebarOpen ? 'md:left-[220px]' : 'md:left-[82px]'}
                `}>

                    <button
                        onClick={() => setSidebarOpen(s => !s)}
                        className="w-9 h-9 flex items-center justify-center rounded-lg
                                   text-gray-900 hover:bg-gray-100 transition-colors"
                    >
                        <Menu size={20} />
                    </button>

                    {/* Center Logo — mobile only */}
                    <div className="md:hidden absolute left-1/2 -translate-x-1/2">
                        <img src={FunLanddLogo} alt="Logo" className="w-8 h-8 object-contain" />
                    </div>

                    {/* Spacer */}
                    <div className="flex-1" />

                    {/* Profile + Logout */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-blue-100">
                            <img src={userProfile} alt="Profile" className="w-full h-full object-cover" />
                        </div>

                        <span className="hidden sm:block text-sm font-semibold text-gray-800">
                            Admin
                        </span>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm
                                       font-medium text-gray-600 border border-gray-200
                                       hover:text-red-500 hover:border-red-300 hover:bg-red-50 transition-all"
                        >
                            <LogOut size={14} />
                            <span className="hidden sm:block">Log Out</span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="mt-[60px] flex-1 p-4 sm:p-6 lg:p-8 bg-white min-h-[calc(100vh-60px)]">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default PanelLayout