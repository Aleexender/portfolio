export type Story = {
  slug: string
  summary: string
  overview: string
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
    diagram: { label: string; nodes: string[] }[]
    sequence?: { actors: string[]; request: string; submit: string; response: string; background: string }
  }[]
}
