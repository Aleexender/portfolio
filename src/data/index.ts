import en from './en'
import ko from './ko'
import workEN from './work.en'
import workKO from './work.ko'
import projectsEN from './projects.en'
import projectsKO from './projects.ko'
import type { Story } from './types'

export const languages = ['en', 'ko'] as const
export type Lang = typeof languages[number]
export const copy = { en, ko }
export const base = import.meta.env.BASE_URL.replace(/\/$/, '')
export const home = (lang: Lang) => base + '/' + lang + '/'
export const pdf = (lang: Lang) => base + '/Jung-Hun-Kim-' + lang + '.pdf'
export const email = 'alexkjh2011@gmail.com'
export const github = 'https://github.com/Aleexender'
export const linkedIn = 'https://www.linkedin.com/in/alex-kim-570834277'
export const journal = 'https://m.blog.naver.com/PostList.naver?blogId=alexkjh0920'
export const skills = [
  'Java, Kotlin, SQL, Python, JavaScript, TypeScript',
  'Spring Boot, Spring Data JPA, Spring Security, Spring AOP, WebClient, Node.js, React, FastAPI, Streamlit',
  'MySQL, PostgreSQL, Redis, RabbitMQ, jOOQ, QueryDSL, Flyway, WebSocket',
  'AWS (ECS, ECR, CloudWatch), GCP (Compute Engine, Cloud SQL, Cloud Run, Artifact Registry), Linux',
  'JUnit 5, Spring REST Docs, GitHub Actions, Docker, Jib, Jenkins, Swagger',
]
export const university = 'University of Derby, UK'
export const activities = [['2023-07','2024-01'], ['2023-07','2024-02'], ['2022'], ['2020-02','2020-06']]
export function period(lang: Lang, [start, end]: string[]) {
  function month(value: string) {
    if (value.length === 4) return value
    return lang === 'ko' ? value.replace('-', '.') : new Date(value + '-01T00:00Z').toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
  }
  return month(start) + ' – ' + (end ? month(end) : copy[lang].present)
}

export const repos = [
  { name: 'JUnit', repo: 'junit-team/junit-framework', pulls: [
    { id: 6419, title: 'Fix null argument injection in @ParameterizedClass lifecycle methods', date: '2026-12-17', related: 'issues/6418', index: 0 },
    { id: 6415, title: 'Preserve whitespace-only CSV fields when trimming is disabled', date: '2026-12-16', related: 'issues/6414', index: 1 },
  ] },
  { name: 'Project Reactor', repo: 'reactor/reactor-core', pulls: [
    { id: 3982, title: 'Refactor mono wrap method', date: '2025-03-14', related: '', index: 2 },
    { id: 3966, title: 'Remove redundant return in subscribe catch block', date: '2025-02-03', related: 'pull/2072', index: 3 },
  ] },
]

type Facts = { name: string; role: (lang: Lang) => string; dates: string[]; stack: string; repo?: string }
const facts: Record<string, Facts> = {
  kotech: { name: 'Kotech', role: lang => copy[lang].jobTitle, dates: ['2025-09','2026-03'], stack: 'Java · Kotlin · Spring Boot · MySQL · jOOQ · JPA · Redis · RabbitMQ · AWS' },
  'the-swing': { name: 'THE SWING', role: lang => copy[lang].jobTitle + ' Intern', dates: ['2024-10','2024-12'], stack: 'Kotlin · Spring Boot · QueryDSL · Slack API · GitHub Actions · AWS ECS' },
  'percent-hotel': { name: 'Percent Hotel', role: () => 'Backend Team Lead', dates: ['2023-12','2024-06'], stack: 'Java · Spring Boot · JPA · QueryDSL · MySQL · H2', repo: 'SCBJ-7/SCBJ-BE' },
  ploutos: { name: 'Ploutos', role: () => 'Backend Developer', dates: ['2026-08','2026-10'], stack: 'Java · Spring Boot · MySQL · Redis · KIS API · GitHub Actions', repo: 'SWPY6/be' },
}
const stories = { en: [...workEN, ...projectsEN], ko: [...workKO, ...projectsKO] }
export function entries(lang: Lang) {
  return stories[lang].map((story: Story) => {
    const info = facts[story.slug]
    const section = info.repo ? 'projects' as const : 'experience' as const
    const path = section + '/' + story.slug + '/'
    return { ...story, ...info, role: info.role(lang), section, path, url: home(lang) + path, period: period(lang, info.dates) }
  })
}
export type Entry = ReturnType<typeof entries>[number]
