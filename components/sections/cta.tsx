import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/layout/page-container"

export function Cta() {
  return (
    <SectionWrapper>
      <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center sm:px-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(255,255,255,0.15),_transparent_60%)]"
        />
        <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
          지금 바로 시작하세요
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
          설정에 시간을 낭비하지 마세요. 5분 안에 프로젝트를 시작하고
          실제 기능 개발에 집중하세요.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">
              무료로 시작하기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
            asChild
          >
            <Link href="/#pricing">요금제 보기</Link>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  )
}
