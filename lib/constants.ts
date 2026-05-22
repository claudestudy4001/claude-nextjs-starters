import type { NavItem, SiteConfig } from "@/types"

export const siteConfig: SiteConfig = {
  name: "클로드 티코스타",
  description: "Next.js 스타터킷 — 빠르게 시작하는 웹 프로젝트 템플릿",
  url: "https://example.com",
  ogImage: "https://example.com/og.jpg",
}

export const navItems: NavItem[] = [
  { title: "홈", href: "/" },
  { title: "요금제", href: "/#pricing" },
  { title: "FAQ", href: "/#faq" },
]

export const dashboardNavItems: NavItem[] = [
  { title: "대시보드", href: "/dashboard", icon: "LayoutDashboard" },
  { title: "사용자", href: "/dashboard/users", icon: "Users" },
  { title: "설정", href: "/dashboard/settings", icon: "Settings" },
]
