import type { Story } from './types'

export default [
  {
    slug: 'kotech',
    summary: 'A multi-tenant research-data platform that serves several universities from one portal.',
    overview:
      'Kotech runs a research-data platform for universities covering researchers, patents, grants and other research content. Administrators, site managers and end users reach it through separate Admin, Manager and User APIs. I worked across those APIs in Kotlin, Java and Spring Boot: I added the platform layer that groups university sites, tuned MySQL queries, moved AI processing off the request path and took part in the Java-to-Kotlin migration. I also built Grafana dashboards on CloudWatch logs to monitor client IPs and API latency.',
    highlights: [
      'Grouped university sites under one platform and verified access rules with 40 API and query tests.',
      'Made researcher lookups about 3× faster by querying institution mappings instead of full employment histories.',
      'Fixed an N+1 problem in meeting notes: two related queries per page instead of two per note.',
      'Moved AI tasks off the request path with RabbitMQ and Redis. Fixed stale banner caches per site.',
      'Helped migrate six modules to Kotlin and built Grafana dashboards for API latency and client IPs.',
    ],
    contributions: [
      'Wrote feature-level tests for REST APIs across eight domains, from patents to grants.',
      'Unified posts from multiple sites on one board with title and body filters and pinned notices.',
      'Integrated an external AI service into the platform’s search.',
      'Integrated the Google Drive API so designers could update in-app workflow guides without a developer.',
      'Generated OpenAPI specifications from Spring REST Docs tests to keep documentation in step with the implementation.',
      'Removed setters from entities to restrict direct state changes.',
      'Automated Kotlin style checks in code review so reviewers could focus on business logic and design.',
      'Shared Claude Code project instructions and reusable agent configurations with the team.',
    ],
    cases: [
      {
        id: 'platform-layer',
        title: 'Adding a platform layer above university sites',
        problem:
          'Content belonged directly to a single site, so the portal had no way to group several universities and decide which sites could see which posts. Each content type also kept its own visibility table.',
        decision:
          'Treat the platform as a level above sites and resolve visibility once at that level instead of per content type.',
        action:
          'I grouped sites under a platform across the Admin, Manager and User APIs, consolidated the content-specific visibility tables into one platform-level table, and enforced access control so users could not read posts from sites they were not affiliated with. I covered the rules with 40 API and query tests.',
        result:
          'One portal could serve multiple universities, posts from different sites could be shown on one board, and visibility rules lived in a single table instead of one per content type.',
        diagram: [
          { label: 'Before', nodes: ['Site', 'Content', 'Per-content visibility tables'] },
          { label: 'After', nodes: ['Platform', 'Site', 'Content'] },
          { label: 'Access', nodes: ['Admin / Manager / User API', 'Platform visibility table', 'Posts from affiliated sites'] },
        ],
      },
      {
        id: 'researcher-query',
        title: 'Speeding up researcher lookups',
        problem:
          'The researcher search read each researcher’s full employment history to work out their institution, processing far more rows than the result needed and keeping users waiting.',
        decision: 'Query the institution mapping directly, since the search only needs each researcher’s institution.',
        action:
          'I rewrote the query to join institution mappings instead of employment histories, added four composite indexes along the MySQL join path and removed four redundant columns from the GROUP BY, leaving three.',
        result:
          'Researcher lookups became about 3x faster, and the simpler GROUP BY returned identical results.',
        diagram: [
          { label: 'Before', nodes: ['Researcher', 'Full employment history', 'GROUP BY 7 columns'] },
          { label: 'After', nodes: ['Researcher', 'Institution mapping', '4 composite indexes', 'GROUP BY 3 columns'] },
        ],
      },
      {
        id: 'meeting-notes-n-plus-one',
        title: 'Removing an N+1 query from meeting notes',
        problem:
          'Loading a page of meeting notes ran two related queries for every note, so database work grew with the page size.',
        action: 'I fetched the related data for the whole page at once instead of note by note.',
        result: 'Related queries dropped from two per note to two per page, reducing database load.',
        diagram: [
          { label: 'Before', nodes: ['Page of notes', 'Each note', '2 queries per note'] },
          { label: 'After', nodes: ['Page of notes', '2 queries per page'] },
        ],
      },
      {
        id: 'async-ai',
        title: 'Taking AI processing off the request path',
        problem:
          'AI tasks ran inside the user’s request, so the API could not respond until the slower AI work finished and users had to wait.',
        action:
          'I moved AI task processing to an asynchronous flow built on RabbitMQ and Redis, and integrated the external AI service into the platform’s search.',
        result:
          'Requests returned without waiting for AI processing to complete, so users could keep working while it ran.',
        diagram: [
          { label: 'Before', nodes: ['User request', 'AI processing', 'Response'] },
        ],
        sequence: {
          actors: ['User', 'API', 'Async processing'],
          request: 'Request', submit: 'Queue task', response: 'Return control', background: 'Run AI task',
        },
      },
      {
        id: 'kotlin-migration',
        title: 'Migrating mixed modules to Kotlin',
        problem:
          'Six modules mixed Java and Kotlin. The migration needed to preserve existing behavior.',
        action:
          'The incremental migration covered 385 Java files and 86 new test classes. I worked on the conversion and regression tests, separated read-only jOOQ queries from transactional JPA writes and removed entity setters.',
        result:
          'All six modules moved to Kotlin with the existing behavior checked by tests, and read and write paths became separate.',
        diagram: [
          { label: 'Timeline', nodes: ['6 mixed modules', 'Incremental conversion and tests', 'Kotlin modules'] },
          { label: 'Reads', nodes: ['Query', 'jOOQ'] },
          { label: 'Writes', nodes: ['Command', 'Transactional JPA service'] },
        ],
      },
      {
        id: 'banner-cache',
        title: 'Invalidating cached banners per site',
        problem:
          'Homepage banners were cached in Redis per site, but updating a banner did not invalidate the cached entry, so a site could keep serving the old banner.',
        action: 'I invalidated the affected site’s Redis cache entry whenever its homepage banner was updated.',
        result: 'Banner updates showed up consistently on the right site.',
        diagram: [
          { label: 'Before', nodes: ['Banner updated', 'Cache unchanged', 'Old banner served'] },
          { label: 'After', nodes: ['Banner updated', 'Site cache entry evicted', 'New banner served'] },
        ],
      },
      {
        id: 'api-monitoring',
        title: 'Monitoring client IPs and API latency',
        problem: 'There was no dashboard to see which client IPs were calling the APIs or how long each API took.',
        action: 'I built Grafana dashboards on top of CloudWatch logs that track client IPs and latency per API.',
        result: 'The team could watch for unusual clients and slow APIs from one place, supporting security and performance monitoring.',
        diagram: [
          { label: 'Flow', nodes: ['API logs', 'CloudWatch', 'Grafana'] },
          { label: 'Metrics', nodes: ['Grafana', 'Client IPs and per-API latency'] },
        ],
      },
    ],
  },
  {
    slug: 'the-swing',
    summary: 'Taxi operations services, including a standalone admin backend for drivers, trips, payments and settlements.',
    overview:
      'THE SWING runs a taxi service whose operations team and customer support manage drivers, trips, payments and settlements. I built the taxi admin backend as a standalone Spring service starting from an empty repository, using Kotlin, Spring Boot and QueryDSL. My work covered the domain structure, Slack-based driver approval, self-service payment tools for customer support, settlement calculation and deployment through GitHub Actions, AWS ECR and ECS.',
    highlights: [
      'Extracted the taxi admin backend from the main application into a standalone Spring service to isolate failures.',
      'Added approval and rejection actions to Slack notifications so driver registrations no longer needed manual data entry by developers.',
      'Built admin APIs that let customer support retry payments and issue refunds without developer intervention.',
      'Implemented Excel-based settlement rules in the backend and exposed them through admin APIs to automate settlement calculations.',
    ],
    contributions: [
      'Organized the admin backend into four domain packages: drivers, trips, users and administration.',
      'Wrapped Slack messaging and inter-service calls in dedicated clients, keeping business logic separate from external APIs.',
      'Set up deployments through GitHub Actions to AWS ECR and ECS with commit-based image tags and serialized workflows.',
    ],
    cases: [
      {
        id: 'standalone-admin',
        title: 'Separating the admin backend from the main application',
        problem:
          'The taxi admin features lived inside the main application, so a problem in admin code could affect the main service.',
        action:
          'I built the admin backend as a standalone Spring service from an empty repository, organized it into drivers, trips, users and administration packages, and put Slack messaging and inter-service communication behind dedicated clients. I deployed it through GitHub Actions to AWS ECR and ECS, tagging images by commit and serializing workflow runs.',
        result:
          'Admin failures were isolated from the main application, and each domain plus each external integration had a clear place in the code.',
        diagram: [
          { label: 'Before', nodes: ['Main application', 'Admin features inside'] },
          { label: 'After', nodes: ['Main application', 'Inter-service client', 'Standalone admin service'] },
          { label: 'Admin domains', nodes: ['Drivers · Trips', 'Users · Administration', 'Slack / service clients'] },
          { label: 'Deploy', nodes: ['GitHub Actions', 'ECR (commit tag)', 'ECS'] },
        ],
      },
      {
        id: 'operator-actions',
        title: 'Moving routine decisions to operators and support',
        problem:
          'Driver registration notifications arrived in Slack, but approving or rejecting them required developers to enter the data by hand. Payment retries and refunds also had to go through a developer.',
        action:
          'I added approve and reject actions to the Slack notifications, processed them in the admin backend and updated the Slack message once the action was handled. I also built admin APIs that customer support could use to retry payments and issue refunds themselves.',
        result:
          'Operators handled driver registrations directly in Slack without manual data entry by developers, and customer support resolved routine payment retries and refunds without developer intervention.',
        diagram: [
          { label: 'Driver: before', nodes: ['Slack notification', 'Developer enters data'] },
          { label: 'Driver: after', nodes: ['Approve / Reject in Slack', 'Admin backend', 'Slack message updated'] },
          { label: 'Payments: before', nodes: ['Customer support', 'Developer', 'Retry / refund'] },
          { label: 'Payments: after', nodes: ['Customer support', 'Admin API', 'Retry / refund'] },
        ],
      },
      {
        id: 'settlement-rules',
        title: 'Turning spreadsheet settlement rules into an API',
        problem: 'Taxi settlement rules were defined in Excel, and calculations followed that spreadsheet rather than the system.',
        action:
          'I implemented the Excel-based business rules in the backend and exposed the settlement calculations through admin APIs.',
        result: 'Taxi settlement calculations were automated and available from the admin backend.',
        diagram: [
          { label: 'Before', nodes: ['Excel rules', 'Settlement calculation'] },
          { label: 'After', nodes: ['Rules in backend', 'Admin API', 'Settlement result'] },
        ],
      },
    ],
  },
] satisfies Story[]
