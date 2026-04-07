import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Sidebar, MobileNav } from '@/components/layout/Sidebar'
import { DashboardPage } from '@/pages/DashboardPage'
import { ProvidersPage } from '@/pages/ProvidersPage'
import { ActivityPage } from '@/pages/ActivityPage'
import { ConnectionsPage } from '@/pages/ConnectionsPage'

export default function App() {
    return (
        <BrowserRouter>
            <div className="flex min-h-screen">
                <Sidebar />
                <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-6xl">
                    <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/providers" element={<ProvidersPage />} />
                        <Route path="/activity" element={<ActivityPage />} />
                        <Route path="/connections" element={<ConnectionsPage />} />
                    </Routes>
                </main>
                <MobileNav />
            </div>
        </BrowserRouter>
    )
}
