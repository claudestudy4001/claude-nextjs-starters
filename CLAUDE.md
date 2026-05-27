@AGENTS.md

# claude-nextjs-starters

Next.js 기반 풀스택 스타터킷. App Router + shadcn/ui + TanStack Query 조합으로 랜딩 페이지, 인증, 대시보드를 포함한 템플릿.

---

## ⚠️ 버전 주의사항

아래 라이브러리들은 **기존 학습 데이터와 API가 다를 수 있다**. 코드 작성 전 반드시 확인할 것.

| 라이브러리 | 버전 | 주요 변경 |
|---|---|---|
| Next.js | **16.2.6** | Breaking changes 다수 (→ `node_modules/next/dist/docs/` 참조) |
| Tailwind CSS | **v4** | CSS-first 설정, `tailwind.config.js` 없음, `@import "tailwindcss"` 방식 |
| Zod | **v4** | `.parse()` 등 일부 API 변경 |
| TanStack Query | **v5** | `useQuery` 옵션 구조 변경 |
| Zustand | **v5** | `create` API 변경 |
| React | **19.2.4** | Concurrent features, `use()` 훅 등 |

---

## 기술 스택

- **프레임워크**: Next.js 16 (App Router 전용, Pages Router 사용 안 함)
- **언어**: TypeScript 5 (`strict: true`, `any` 금지)
- **스타일**: Tailwind CSS v4 + `tw-animate-css`
- **UI 컴포넌트**: shadcn/ui (Radix UI 기반)
- **서버 상태**: TanStack Query v5
- **클라이언트 상태**: Zustand v5
- **폼**: React Hook Form v7 + Zod v4
- **테이블**: TanStack Table v8
- **알림(Toast)**: Sonner v2
- **애니메이션**: Motion v12
- **테마**: next-themes (system/light/dark)
- **아이콘**: lucide-react

---

## 디렉토리 구조

```
app/
  layout.tsx              # 루트 레이아웃 (Providers + Toaster 포함)
  page.tsx                # 랜딩 페이지
  globals.css             # Tailwind v4 설정 (@theme inline, CSS 변수)
  (auth)/                 # 인증 라우트 그룹 (URL: /login, /register)
    login/page.tsx
    register/page.tsx
  dashboard/
    layout.tsx            # 사이드바 레이아웃
    page.tsx
    columns.tsx           # TanStack Table 컬럼 정의 (use client)

components/
  ui/                     # shadcn/ui 컴포넌트 → 직접 수정 금지
  common/                 # 재사용 공용 컴포넌트
    data-table.tsx        # 제네릭 DataTable (정렬/필터/페이지네이션)
    theme-toggle.tsx
    loading.tsx
    empty-state.tsx
  layout/
    header.tsx            # 랜딩 페이지 헤더
    footer.tsx
    sidebar.tsx           # 대시보드 AppSidebar
    page-container.tsx
  sections/               # 랜딩 페이지 섹션 컴포넌트
    hero.tsx / stats.tsx / features.tsx / pricing.tsx
    testimonials.tsx / faq.tsx / cta.tsx
  forms/                  # React Hook Form 기반 폼
    login-form.tsx
    register-form.tsx
    contact-form.tsx
  providers.tsx           # QueryClientProvider > ThemeProvider > TooltipProvider

lib/
  constants.ts            # siteConfig, navItems, dashboardNavItems
  validations.ts          # Zod 스키마 및 inferred 타입
  utils.ts                # cn() = clsx + tailwind-merge
  query-client.ts         # TanStack Query 클라이언트 (SSR 안전)

types/
  index.ts                # 공유 타입: NavItem, SiteConfig, PricingPlan, Testimonial 등
```

---

## 경로 별칭

```ts
// tsconfig.json: "@/*" → "./*" (루트 기준, src/ 없음)
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/constants"
```

---

## 핵심 규칙

1. **`any` 타입 금지** — unknown 또는 제네릭 사용
2. **`components/ui/`는 수정 금지** — shadcn/ui 재생성 시 덮어씌워짐
3. **CSS 클래스 병합은 `cn()` 사용** (`lib/utils.ts`)
4. **Toast는 Sonner 사용** — `import { toast } from "sonner"`
5. **폼은 반드시 React Hook Form + Zod** — 직접 state 관리 금지
6. **들여쓰기 2칸**, 변수명 camelCase, 컴포넌트 PascalCase

---

## 컴포넌트 추가

```bash
# shadcn/ui 컴포넌트 추가
npx shadcn@latest add [컴포넌트명]
# 예: npx shadcn@latest add dialog
```

---

## 주요 패턴

### 폼 컴포넌트
```tsx
"use client"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { mySchema, type MyInput } from "@/lib/validations"

export function MyForm() {
  const form = useForm<MyInput>({ resolver: zodResolver(mySchema) })
  const onSubmit = async (data: MyInput) => {
    try { /* API 호출 */ toast.success("완료!") }
    catch { toast.error("실패") }
  }
  return <Form {...form}><form onSubmit={form.handleSubmit(onSubmit)}>...</form></Form>
}
```

### DataTable 사용
```tsx
// 1. columns.tsx에 "use client" + ColumnDef 정의
// 2. 페이지에서 DataTable 임포트
<DataTable columns={myColumns} data={data} searchKey="name" searchPlaceholder="검색..." />
```

### 서버/클라이언트 컴포넌트 분류

**기본(서버)**: `app/` 페이지, `sections/`, `layout/` 컴포넌트  
**클라이언트(`"use client"`)**: `forms/`, `components/providers.tsx`, `common/data-table.tsx`, `common/theme-toggle.tsx`, `dashboard/columns.tsx`

---

## 개발 명령어

```bash
npm run dev    # 개발 서버 (기본 http://localhost:3000)
npm run build  # 프로덕션 빌드
npm run lint   # ESLint 검사
```

---

## 미완성 기능 (TODO)

- **인증 API 미연동**: `forms/login-form.tsx`, `forms/register-form.tsx`에 `// TODO: 실제 인증 API 연동` 표시
- **미구현 페이지**: `/dashboard/users`, `/dashboard/settings`, `/forgot-password` (navItem/링크는 존재)
- **실제 데이터 연동**: 대시보드는 현재 목업 데이터 사용
- **Zustand 스토어**: 설치되어 있지만 아직 스토어 파일 없음 (`store/` 디렉토리 생성 필요)
