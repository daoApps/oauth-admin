import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, Button } from '@tao/ui'
import { api, type ActivityLog } from '@/lib/api'
import { formatDate } from '@tao/shared'

const ACTION_LABELS: Record<string, string> = {
    'oauth.login': '登录',
    'oauth.link': '关联',
    'oauth.unlink': '解除关联',
    'oauth.token_refresh': 'Token 刷新',
    'oauth.onboarding_complete': '引导完成',
    'oauth.credential.create': '创建凭证',
    'oauth.credential.update': '更新凭证',
    'oauth.credential.delete': '删除凭证',
}

const STATUS_STYLES: Record<string, string> = {
    success: 'bg-success/10 text-success',
    failed: 'bg-destructive/10 text-destructive',
}

export function ActivityPage() {
    const [logs, setLogs] = useState<ActivityLog[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [filters, setFilters] = useState({
        provider: '',
        action: '',
        status: '',
    })

    const fetchLogs = () => {
        setLoading(true)
        const params: Record<string, string> = {}
        if (filters.provider) params.provider = filters.provider
        if (filters.action) params.action = filters.action
        if (filters.status) params.status = filters.status

        api
            .getActivityLogs(Object.keys(params).length ? params : undefined)
            .then(setLogs)
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        fetchLogs()
    }, [])

    const handleFilter = () => {
        fetchLogs()
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h2 className="text-2xl font-bold">活动日志</h2>
                <p className="text-muted-foreground text-sm mt-1">监控 OAuth 认证活动</p>
            </div>

            {error && (
                <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg text-sm">
                    {error}
                </div>
            )}

            <Card>
                <CardContent className="py-3">
                    <div className="flex flex-wrap items-center gap-3">
                        <select
                            className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
                            value={filters.provider}
                            onChange={(e) => setFilters({ ...filters, provider: e.target.value })}
                        >
                            <option value="">全部提供商</option>
                            <option value="google">Google</option>
                            <option value="github">GitHub</option>
                        </select>
                        <select
                            className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
                            value={filters.action}
                            onChange={(e) => setFilters({ ...filters, action: e.target.value })}
                        >
                            <option value="">全部操作</option>
                            {Object.entries(ACTION_LABELS).map(([key, label]) => (
                                <option key={key} value={key}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        <select
                            className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
                            value={filters.status}
                            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                        >
                            <option value="">全部状态</option>
                            <option value="success">成功</option>
                            <option value="failed">失败</option>
                        </select>
                        <Button size="sm" onClick={handleFilter}>
                            筛选
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {loading ? (
                <div className="text-muted-foreground text-center py-8">加载中...</div>
            ) : logs.length === 0 ? (
                <Card>
                    <CardContent className="text-center py-12 text-muted-foreground">
                        暂无活动记录
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border text-left">
                                    <th className="px-4 py-3 font-medium text-muted-foreground">时间</th>
                                    <th className="px-4 py-3 font-medium text-muted-foreground">操作</th>
                                    <th className="px-4 py-3 font-medium text-muted-foreground">状态</th>
                                    <th className="px-4 py-3 font-medium text-muted-foreground">提供商</th>
                                    <th className="px-4 py-3 font-medium text-muted-foreground">用户 ID</th>
                                    <th className="px-4 py-3 font-medium text-muted-foreground">IP 地址</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.map((log) => (
                                    <tr key={log.id} className="border-b border-border/50 hover:bg-accent/50">
                                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                                            {formatDate(log.timestamp)}
                                        </td>
                                        <td className="px-4 py-3">
                                            {ACTION_LABELS[log.action] ?? log.action}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLES[log.status] ?? ''}`}
                                            >
                                                {log.status === 'success' ? '成功' : '失败'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">{log.provider ?? '-'}</td>
                                        <td className="px-4 py-3 text-muted-foreground font-mono text-xs">
                                            {log.user_id ? log.user_id.slice(0, 12) + '...' : '-'}
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">{log.ip_address || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}
        </div>
    )
}
