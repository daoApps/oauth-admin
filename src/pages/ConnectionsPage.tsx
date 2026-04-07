import { Card, CardContent } from '@tao/ui'
import { Link2 } from 'lucide-react'

export function ConnectionsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h2 className="text-2xl font-bold">连接管理</h2>
                <p className="text-muted-foreground text-sm mt-1">
                    查看和管理用户的 OAuth 提供商连接
                </p>
            </div>

            <Card>
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="p-4 rounded-full bg-primary/10 mb-4">
                        <Link2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">连接管理</h3>
                    <p className="text-sm text-muted-foreground mt-2 max-w-md">
                        此页面用于管理用户与 OAuth 提供商之间的连接关系。
                        连接数据可通过 API 端点 <code className="text-xs bg-muted px-1.5 py-0.5 rounded">/api/v1/oauth/connections</code> 访问。
                    </p>
                    <p className="text-sm text-muted-foreground mt-4">
                        管理员可以查看所有用户的连接状态、解除异常连接，以及监控连接活动。
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
