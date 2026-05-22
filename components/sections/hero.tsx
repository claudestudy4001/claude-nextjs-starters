import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* 배경 그라디언트 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/10 via-background to-background"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6 gap-1.5">
            <Sparkles className="h-3 w-3" />
            Next.js 16 스타터킷
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            빠르게 시작하는
            <br />
            <span className="text-primary">웹 프로젝트</span> 템플릿
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            shadcn/ui, Tailwind CSS, React Query, Zustand까지 —{" "}
            검증된 스택으로 바로 시작하세요.
            <br />
            보일러플레이트 설정 없이 실제 기능 개발에만 집중합니다.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/register">
                무료로 시작하기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/#features">기능 살펴보기</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
