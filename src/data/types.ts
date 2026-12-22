export type Story = {
  slug: string
  summary: string
  overview: string
  architecture: { service: string; paths: [string, string, string, ...string[]][] }
  highlights: string[]
  contributions: string[]
  cases: {
    id: string
    title: string
    problem: string
    investigation?: string
    decision?: string
    action: string
    result: string
    lesson?: string
    diagram: { label: string; nodes: string[]; tone?: 'before' | 'after' }[]
    timings?: { label: string; before: number; after: number }[]
    timeline?: { initial: string; discount: string; threshold: string; end: string }
    sequence?: { actors: string[]; request: string; submit: string; response: string; background: string }
  }[]
}
