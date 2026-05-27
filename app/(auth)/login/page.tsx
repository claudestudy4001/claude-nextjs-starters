import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LoginForm } from "@/components/forms/login-form"
import { siteConfig } from "@/lib/constants"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "로그인",
}

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted/40 p-6 md:p-10">
      {/* 브랜드 로고 */}
      <Link href="/" className="font-heading text-xl font-semibold tracking-tight">
        {siteConfig.name}
      </Link>

      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl">로그인</CardTitle>
          <CardDescription>
            계정에 로그인하여 서비스를 이용하세요
          </CardDescription>
          {/* 우상단 회원가입 링크 (CardAction 활용) */}
          <CardAction>
            <Button variant="link" size="sm" asChild>
              <Link href="/register">회원가입</Link>
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  )
}
