export type NavItem = {
  title: string
  href: string
  icon?: string
  disabled?: boolean
  external?: boolean
}

export type SiteConfig = {
  name: string
  description: string
  url: string
  ogImage: string
}

export type PricingPlan = {
  name: string
  description: string
  price: {
    monthly: number
    annually: number
  }
  features: string[]
  highlighted?: boolean
  cta: string
}

export type Testimonial = {
  name: string
  role: string
  company: string
  content: string
  avatarUrl?: string
}

export type Feature = {
  title: string
  description: string
  icon: string
}

export type Stat = {
  label: string
  value: string
  description?: string
}

export type FaqItem = {
  question: string
  answer: string
}

export type TableColumn<T> = {
  key: keyof T
  header: string
  cell?: (value: T[keyof T], row: T) => React.ReactNode
  sortable?: boolean
}
