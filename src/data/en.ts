export default {
  name: 'Jung Hun Kim', other: 'Alex Kim', city: 'Seoul, South Korea',
  intro: 'I’ve spent about ten months building Java and Kotlin services with Spring Boot. At Kotech, I cut average researcher name-search query time by 64% and moved AI searches off the request path so users could keep working. I’ve also contributed fixes to JUnit and refactored code in Project Reactor.',
  skills: 'Technical Skills', groups: ['Programming Languages', 'Frameworks', 'Databases & Messaging', 'Cloud & Infrastructure', 'Testing & Delivery'],
  nav: { experience: 'Experience', projects: 'Projects', source: 'Open Source', about: 'About' },
  experience: 'Professional Experience', projects: 'Personal Projects', source: 'Open Source Contributions',
  reviews: [
    'A regression rejected null in lifecycle methods even when field injection worked. I removed the non-null check, marked the return type nullable and added an integration test for both before and after callbacks.',
    'With trimming off, CSV parsing still turned spaces into null. I changed the check from blank to empty in that mode and added a regression test. Unquoted spaces now survive while empty fields still yield null.',
    'I simplified the return paths in Mono.wrap() and Mono.fromDirect() without changing how Reactor wraps publishers or restores thread-local context.',
    'Mono.subscribe() explicitly returned at the end of its catch block. I removed the redundant return; the method still exits after reporting the error.'
  ],
  education: 'Education', degree: 'Bachelor of Arts with Honours in International Hospitality Management',
  activities: 'Activities', entries: [
    ['Yanolja Backend Bootcamp', 'Led the backend team for the final project, which placed second overall.'],
    ['CS & Object-Oriented Programming Study Groups', 'Organized computer science discussions, object-oriented design sessions and group coding practice.'],
    ['Learning Journal', 'I document algorithms, OS and networking concepts, Spring and database internals, including debugging notes on concurrency and domain modeling.'],
    ['Food & Beverage Manager · IHTTI, Switzerland', 'Worked with an international team to resolve guest concerns in English.']
  ],
  present: 'Present', qualifications: 'Certifications & Languages', certificate: 'Linux Master Level 2', languages: 'Korean (native) · English (fluent) · French (beginner)',
  contact: 'Contact', email: 'Email', resume: 'Resume PDF', download: 'Download resume', menu: 'Menu', skip: 'Skip to content', theme: 'Dark mode', top: 'Back to top', more: 'View case study', issue: 'Issue', related: 'Prior PR',
  back: 'Back to', contents: 'On this page', next: 'Next', overview: 'Overview', architecture: 'Architecture', contributions: 'Key contributions', challenges: 'Technical challenges',
  problem: 'Problem', investigation: 'Investigation', decision: 'Decision', action: 'Implementation', result: 'Result', lesson: 'Lessons learned',
}
