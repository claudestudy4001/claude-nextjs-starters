import {
  Zap,
  Shield,
  Palette,
  Code2,
  Globe,
  BarChart3,
} from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { SectionWrapper } from "@/components/layout/page-container"
import type { Feature } from "@/types"

const features: Feature[] = [
  {
    title: "빠른 개발 속도",
    description: "Turbopack 기반의 빠른 빌드와 HMR로 개발 경험을 극대화합니다.",
    icon: "Zap",
  },
  {
    title: "타입 안정성",
    description: "TypeScript + Zod로 런타임 오류를 컴파일 타임에 잡아냅니다.",
    icon: "Shield",
  },
  {
    title: "아름다운 UI",
    description: "shadcn/ui + Tailwind CSS로 디자인 시스템을 손쉽게 커스터마이징합니다.",
    icon: "Palette",
  },
  {
    title: "완성된 폼 시스템",
    description: "React Hook Form + Zod 기반의 검증된 폼 컴포넌트를 즉시 사용합니다.",
    icon: "Code2",
  },
  {
    title: "서버 상태 관리",
    description: "React Query로 캐싱, 재시도, 동기화를 자동으로 처리합니다.",
    icon: "Globe",
  },
  {
    title: "데이터 시각화",
    description: "TanStack Table 기반의 정렬, 필터, 페이지네이션 테이블을 바로 사용합니다.",
    icon: "BarChart3",
  },
]

const iconMap = { Zap, Shield, Palette, Code2, Globe, BarChart3 }

export function Features() {
  return (
    <SectionWrapper id="features">
      <div className="mx-auto max-w-2xl text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          모든 것이 준비되어 있습니다
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          반복적인 설정 작업 없이 검증된 도구들이 완벽하게 연결된 상태로 제공됩니다.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = iconMap[feature.icon as keyof typeof iconMap]
          return (
            <Card key={feature.title} className="group hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                  {Icon && <Icon className="h-5 w-5" />}
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
