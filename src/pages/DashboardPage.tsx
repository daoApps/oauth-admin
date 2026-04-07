import { useEffect, useState } from 'react'
import { Activity, KeyRound, Link2, Users } from 'lucide-react'
import { Card, CardContent } from '@tao/ui'
import { api, type Stats } from '@/lib/api'

export function DashboardPage() {
    const [stats, setStats] = useState<Stats | null>(null)
    const [healthy, setHealthy] = useState<boolean | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([
            api.getStats().catch(() => null),
            api.health().then(() => true).catch(() => false),
        ]).then(([s, h]) => {
            setStats(s)
            setHealthy(h)
            setLoading(false)
        })
    }, [])

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-muted-foreground">加载中...</div>
            </div>
        )
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h2 className="text-2xl font-bold">概览</h2>
                <p className="text-muted-foreground text-sm mt-1">OAuth 服务运行状态</p>
            </div>

            <div className="flex items-center gap-2">
                <div
                    className={`w-2.5 h-2.5 rounded-full ${healthy ? 'bg-success' : 'bg-destructive'}`}
                />
                <span className="text-sm text-muted-foreground">
                    服务状态: {healthy ? '正常运行' : '无法连接'}
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    icon={Link2}
                    label="总连接数"
                    value={stats?.total_connections ?? 0}
                />
                <StatCard
                    icon={Users}
                    label="活跃连接"
                    value={stats?.active_connections ?? 0}
                />
                <StatCard
                    icon={KeyRound}
                    label="提供商"
                    value={2}
                />
                <StatCard
                    icon={Activity}
                    label="服务状态"
                    value={healthy ? '正常' : '异常'}
                    accent={healthy ? 'text-success' : 'text-destructive'}
                />
            </div>
        </div>
    )
}

function StatCard({
    icon: Icon,
    label,
    value,
    accent,
}: {
    icon: React.ElementType
    label: string
    value: number | string
    accent?: string
}) {
    return (
        <Card>
            <CardContent className="flex items-center gap-4 py-5">
                <div className="p-2.5 rounded-lg bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className={`text-xl font-bold mt-0.5 ${accent ?? ''}`}>{value}</p>
                </div>
            </CardContent>
        </Card>
    )
}
