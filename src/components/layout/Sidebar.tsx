import { NavLink } from 'react-router-dom'
import { LayoutDashboard, KeyRound, Activity, Link2, LogOut } from 'lucide-react'
import { cn } from '@tao/shared'

const navItems = [
    { to: '/', icon: LayoutDashboard, label: '概览' },
    { to: '/providers', icon: KeyRound, label: '提供商' },
    { to: '/activity', icon: Activity, label: '活动日志' },
    { to: '/connections', icon: Link2, label: '连接管理' },
]

export function Sidebar() {
    return (
        <aside className="hidden md:flex flex-col w-60 border-r border-border bg-card p-4 gap-1">
            <div className="px-3 py-4 mb-4">
                <h1 className="text-lg font-bold text-foreground">OAuth Admin</h1>
                <p className="text-xs text-muted-foreground">认证管理面板</p>
            </div>

            <nav className="flex-1 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                            cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                            )
                        }
                    >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <button
                onClick={() => {
                    localStorage.removeItem('oauth_admin_token')
                    window.location.reload()
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
                <LogOut className="w-4 h-4" />
                退出登录
            </button>
        </aside>
    )
}

export function MobileNav() {
    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border flex justify-around py-2 z-50">
            {navItems.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                        cn(
                            'flex flex-col items-center gap-1 px-3 py-1 text-xs transition-colors',
                            isActive ? 'text-primary' : 'text-muted-foreground'
                        )
                    }
                >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                </NavLink>
            ))}
        </nav>
    )
}
