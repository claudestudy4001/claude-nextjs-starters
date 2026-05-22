import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { DataTable } from "@/components/common/data-table"
import { userColumns, type User } from "./columns"

const demoUsers: User[] = Array.from({ length: 23 }, (_, i) => ({
  id: String(i + 1),
  name: `사용자 ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: (["admin", "user", "editor"] as const)[i % 3],
  status: i % 4 === 0 ? "inactive" : "active",
  createdAt: new Date(2024, i % 12, (i % 28) + 1).toLocaleDateString("ko-KR"),
}))

const stats = [
  { label: "전체 사용자", value: "23", description: "등록된 사용자 수" },
  { label: "활성 사용자", value: "20", description: "이번 달 접속" },
  { label: "신규 가입", value: "5", description: "이번 주 가입" },
  { label: "관리자", value: "3", description: "관리자 계정" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">사용자 현황을 한눈에 확인하세요.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-3xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>사용자 목록</CardTitle>
          <CardDescription>등록된 모든 사용자를 관리합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={userColumns}
            data={demoUsers}
            searchKey="name"
            searchPlaceholder="이름으로 검색..."
          />
        </CardContent>
      </Card>
    </div>
  )
}
