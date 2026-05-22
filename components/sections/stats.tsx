import { SectionWrapper } from "@/components/layout/page-container"
import type { Stat } from "@/types"

const stats: Stat[] = [
  { label: "월간 활성 사용자", value: "10,000+", description: "전 세계 개발자" },
  { label: "깃허브 스타", value: "2,400+", description: "오픈소스 커뮤니티" },
  { label: "컴포넌트", value: "40+", description: "즉시 사용 가능" },
  { label: "빌드 시간", value: "< 30s", description: "Turbopack 기반" },
]

export function Stats() {
  return (
    <SectionWrapper className="bg-muted/40">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-bold tracking-tight sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-sm font-semibold">{stat.label}</p>
            {stat.description && (
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
