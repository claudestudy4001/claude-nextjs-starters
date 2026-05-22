import { Star } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { SectionWrapper } from "@/components/layout/page-container"
import type { Testimonial } from "@/types"

const testimonials: Testimonial[] = [
  {
    name: "김민준",
    role: "CTO",
    company: "테크스타트업",
    content:
      "이 스타터킷 덕분에 프로젝트 초기 설정에 걸리는 시간이 3일에서 1시간으로 줄었어요. 특히 React Query와 Zustand 조합이 완벽하게 세팅되어 있어서 바로 비즈니스 로직에 집중할 수 있었습니다.",
  },
  {
    name: "이서연",
    role: "프론트엔드 개발자",
    company: "디자인 에이전시",
    content:
      "shadcn/ui 컴포넌트들이 이미 테마에 맞게 구성되어 있어서 디자이너와의 협업이 훨씬 수월해졌습니다. 다크모드도 기본 지원되는 게 정말 편리합니다.",
  },
  {
    name: "박지훈",
    role: "풀스택 개발자",
    company: "프리랜서",
    content:
      "클라이언트 프로젝트마다 반복하던 보일러플레이트 설정을 이제는 안 해도 됩니다. TypeScript 타입도 잘 정의되어 있어서 개발 속도가 눈에 띄게 빨라졌어요.",
  },
]

export function Testimonials() {
  return (
    <SectionWrapper>
      <div className="mx-auto max-w-2xl text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          개발자들의 후기
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          전 세계 개발자들이 이 스타터킷으로 더 빠르게 제품을 만들고 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <Card key={t.name} className="flex flex-col">
            <CardHeader>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="text-xs">
                    {t.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  )
}
