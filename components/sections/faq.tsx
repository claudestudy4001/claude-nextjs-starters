import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SectionWrapper } from "@/components/layout/page-container"
import type { FaqItem } from "@/types"

const faqs: FaqItem[] = [
  {
    question: "상업적 프로젝트에 사용할 수 있나요?",
    answer:
      "네, MIT 라이선스로 배포되어 상업적 프로젝트를 포함한 모든 용도로 자유롭게 사용하실 수 있습니다.",
  },
  {
    question: "Next.js 버전 요구사항이 있나요?",
    answer:
      "이 스타터킷은 Next.js 16(App Router)을 기반으로 합니다. React 19와 Tailwind CSS v4를 사용합니다.",
  },
  {
    question: "백엔드 API는 포함되어 있나요?",
    answer:
      "기본 스타터킷은 프론트엔드에 집중합니다. React Query 설정이 되어 있어 어떤 REST API나 GraphQL 서버와도 쉽게 연동할 수 있습니다.",
  },
  {
    question: "인증 기능은 어떻게 추가하나요?",
    answer:
      "NextAuth.js(Auth.js) 또는 Clerk과 연동하기 쉽도록 구조가 설계되어 있습니다. 로그인/회원가입 폼 컴포넌트와 유효성 검사 스키마가 이미 준비되어 있습니다.",
  },
  {
    question: "데이터베이스 연동은 어떻게 하나요?",
    answer:
      "Prisma, Drizzle ORM 등 어떤 ORM과도 연동 가능합니다. Next.js Route Handler를 활용해 서버사이드 데이터 처리를 구현하면 됩니다.",
  },
]

export function Faq() {
  return (
    <SectionWrapper id="faq" className="bg-muted/40">
      <div className="mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            자주 묻는 질문
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            궁금한 점이 있으시면 언제든지 문의해주세요.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </SectionWrapper>
  )
}
