"use client"

import type { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"

export type User = {
  id: string
  name: string
  email: string
  role: "admin" | "user" | "editor"
  status: "active" | "inactive"
  createdAt: string
}

export const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: "이름",
    enableSorting: true,
  },
  {
    accessorKey: "email",
    header: "이메일",
    enableSorting: true,
  },
  {
    accessorKey: "role",
    header: "역할",
    cell: ({ row }) => {
      const role = row.getValue("role") as string
      const labels: Record<string, string> = { admin: "관리자", user: "사용자", editor: "에디터" }
      return <Badge variant="secondary">{labels[role] ?? role}</Badge>
    },
  },
  {
    accessorKey: "status",
    header: "상태",
    cell: ({ row }) => {
      const active = row.getValue("status") === "active"
      return (
        <Badge variant={active ? "default" : "outline"}>
          {active ? "활성" : "비활성"}
        </Badge>
      )
    },
  },
  {
    accessorKey: "createdAt",
    header: "가입일",
    enableSorting: true,
  },
]
