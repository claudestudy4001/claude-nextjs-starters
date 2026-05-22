"use client"

import { useState } from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SectionWrapper } from "@/components/layout/page-container"
import { cn } from "@/lib/utils"
import type { PricingPlan } from "@/types"

const plans: PricingPlan[] = [
  {
    name: "무료",
    description: "개인 프로젝트와 학습에 적합",
    price: { monthly: 0, annually: 0 },
    features: ["3개 프로젝트", "기본 컴포넌트", "커뮤니티 지원", "GitHub 연동"],
    cta: "무료로 시작",
  },
  {
    name: "프로",
    description: "스타트업과 성장하는 팀을 위한",
    price: { monthly: 29000, annually: 23000 },
    features: [
      "무제한 프로젝트",
      "모든 컴포넌트",
      "우선 지원",
      "팀 협업",
      "고급 분석",
      "커스텀 도메인",
    ],
    highlighted: true,
    cta: "프로 시작하기",
  },
  {
    name: "엔터프라이즈",
    description: "대규모 조직을 위한 맞춤형",
    price: { monthly: 99000, annually: 79000 },
    features: [
      "모든 프로 기능",
      "전담 매니저",
      "SLA 보장",
      "온프레미스 옵션",
      "SSO 연동",
      "감사 로그",
    ],
    cta: "문의하기",
  },
]

export function Pricing() {
  const [annually, setAnnually] = useState(false)

  return (
    <SectionWrapper id="pricing" className="bg-muted/40">
      <div className="mx-auto max-w-2xl text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          합리적인 요금제
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          팀 규모와 필요에 맞는 플랜을 선택하세요.
        </p>

        {/* 연간/월간 토글 */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <span className={cn("text-sm", !annually && "font-semibold")}>월간</span>
          <button
            role="switch"
            aria-checked={annually}
            onClick={() => setAnnually((v) => !v)}
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
              annually ? "bg-primary" : "bg-muted-foreground/30"
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 rounded-full bg-white transition-transform",
                annually ? "translate-x-6" : "translate-x-1"
              )}
            />
          </button>
          <span className={cn("text-sm", annually && "font-semibold")}>
            연간 <Badge variant="secondary" className="ml-1">20% 할인</Badge>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "relative flex flex-col",
              plan.highlighted && "border-primary shadow-lg ring-2 ring-primary"
            )}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge>가장 인기</Badge>
              </div>
            )}

            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">
                  {(annually ? plan.price.annually : plan.price.monthly).toLocaleString()}
                </span>
                <span className="text-muted-foreground">
                  {plan.price.monthly === 0 ? "" : "원/월"}
                </span>
              </div>
            </CardHeader>

            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter>
              <Button
                className="w-full"
                variant={plan.highlighted ? "default" : "outline"}
                asChild
              >
                <Link href="/register">{plan.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  )
}
