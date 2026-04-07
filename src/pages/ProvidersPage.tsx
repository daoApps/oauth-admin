import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@tao/ui'
import { Button } from '@tao/ui'
import { api, type Credential, type CredentialCreate } from '@/lib/api'
import { formatDate } from '@tao/shared'

export function ProvidersPage() {
    const [credentials, setCredentials] = useState<Credential[]>([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [error, setError] = useState('')

    const fetchCredentials = () => {
        setLoading(true)
        api
            .listCredentials()
            .then(setCredentials)
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false))
    }

    useEffect(() => {
        fetchCredentials()
    }, [])

    const handleDelete = async (id: string) => {
        if (!confirm('确定删除此凭证?')) return
        try {
            await api.deleteCredential(id)
            fetchCredentials()
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : '删除失败')
        }
    }

    const handleToggle = async (cred: Credential) => {
        try {
            await api.updateCredential(cred.id, { enabled: !cred.enabled })
            fetchCredentials()
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : '更新失败')
        }
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold">提供商管理</h2>
                    <p className="text-muted-foreground text-sm mt-1">管理 OAuth 应用凭证</p>
                </div>
                <Button onClick={() => setShowForm(!showForm)}>
                    <Plus className="w-4 h-4 mr-2" />
                    添加凭证
                </Button>
            </div>

            {error && (
                <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg text-sm">
                    {error}
                    <button className="ml-2 underline" onClick={() => setError('')}>
                        关闭
                    </button>
                </div>
            )}

            {showForm && (
                <CredentialForm
                    onSuccess={() => {
                        setShowForm(false)
                        fetchCredentials()
                    }}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {loading ? (
                <div className="text-muted-foreground text-center py-8">加载中...</div>
            ) : credentials.length === 0 ? (
                <Card>
                    <CardContent className="text-center py-12 text-muted-foreground">
                        暂无凭证，点击上方按钮添加
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-3">
                    {credentials.map((cred) => (
                        <Card key={cred.id}>
                            <CardContent className="flex items-center justify-between py-4">
                                <div className="flex items-center gap-4">
                                    <ProviderIcon provider={cred.provider} />
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium">
                                                {cred.display_name || cred.provider}
                                            </span>
                                            <span
                                                className={`text-xs px-2 py-0.5 rounded-full ${cred.enabled
                                                    ? 'bg-success/10 text-success'
                                                    : 'bg-muted text-muted-foreground'
                                                    }`}
                                            >
                                                {cred.enabled ? '启用' : '禁用'}
                                            </span>
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            Client ID: {cred.client_id.slice(0, 20)}...
                                            &nbsp;&middot;&nbsp;
                                            更新于 {formatDate(cred.updated_at)}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Scopes: {cred.allowed_scopes.join(', ') || '无'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleToggle(cred)}
                                        title={cred.enabled ? '禁用' : '启用'}
                                    >
                                        {cred.enabled ? (
                                            <X className="w-4 h-4" />
                                        ) : (
                                            <Check className="w-4 h-4" />
                                        )}
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleDelete(cred.id)}
                                        className="hover:text-destructive"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}

function ProviderIcon({ provider }: { provider: string }) {
    const colors: Record<string, string> = {
        google: 'bg-red-100 text-red-600',
        github: 'bg-gray-100 text-gray-800',
    }
    return (
        <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${colors[provider] ?? 'bg-primary/10 text-primary'}`}
        >
            {provider.slice(0, 2).toUpperCase()}
        </div>
    )
}

function CredentialForm({
    onSuccess,
    onCancel,
}: {
    onSuccess: () => void
    onCancel: () => void
}) {
    const [form, setForm] = useState<CredentialCreate>({
        provider: 'google',
        client_id: '',
        client_secret: '',
        display_name: '',
        redirect_uri: '',
        allowed_scopes: [],
        enabled: true,
    })
    const [scopeInput, setScopeInput] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)
        setError('')
        try {
            const data = {
                ...form,
                allowed_scopes: scopeInput
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
            }
            await api.createCredential(data)
            onSuccess()
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : '创建失败')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>添加 OAuth 凭证</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="bg-destructive/10 text-destructive px-3 py-2 rounded text-sm">
                            {error}
                        </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className="block">
                            <span className="text-sm font-medium">提供商</span>
                            <select
                                className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                                value={form.provider}
                                onChange={(e) => setForm({ ...form, provider: e.target.value })}
                            >
                                <option value="google">Google</option>
                                <option value="github">GitHub</option>
                            </select>
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium">显示名称</span>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                                value={form.display_name}
                                onChange={(e) => setForm({ ...form, display_name: e.target.value })}
                                placeholder="如: Google OAuth"
                            />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium">Client ID</span>
                            <input
                                type="text"
                                required
                                className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                                value={form.client_id}
                                onChange={(e) => setForm({ ...form, client_id: e.target.value })}
                            />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium">Client Secret</span>
                            <input
                                type="password"
                                required
                                className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                                value={form.client_secret}
                                onChange={(e) => setForm({ ...form, client_secret: e.target.value })}
                            />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium">回调 URI</span>
                            <input
                                type="url"
                                required
                                className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                                value={form.redirect_uri}
                                onChange={(e) => setForm({ ...form, redirect_uri: e.target.value })}
                                placeholder="http://localhost:8002/api/v1/oauth/callback/google"
                            />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium">Scopes (逗号分隔)</span>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                                value={scopeInput}
                                onChange={(e) => setScopeInput(e.target.value)}
                                placeholder="openid, email, profile"
                            />
                        </label>
                    </div>
                    <div className="flex gap-2 justify-end pt-2">
                        <Button type="button" variant="outline" onClick={onCancel}>
                            取消
                        </Button>
                        <Button type="submit" disabled={submitting}>
                            {submitting ? '提交中...' : '创建'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
