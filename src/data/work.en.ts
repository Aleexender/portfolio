import type { Story } from './types'

export default [
  {
    slug: 'kotech',
    architecture: {
      service: 'Unified University Research Portal',
      paths: [
        ['Site access', 'Verify platform and site membership', 'Allow or deny access'],
        ['Researcher search', 'Limit search to affiliated sites', 'Build a dynamic jOOQ query', 'Query across sites in MySQL'],
        ['AI search', 'Publish request to RabbitMQ', 'Process asynchronously via an external AI service', 'Receive response via RabbitMQ', 'Store results in Redis', 'Retrieve results by request ID'],
      ],
    },
    summary: 'A multi-tenant research-data platform that serves several universities from one portal.',
    overview:
      'Kotech runs a research-data platform for universities covering researchers, patents, grants and other research content. Administrators, site managers and end users reach it through separate Admin, Manager and User APIs. I worked across those APIs in Kotlin, Java and Spring Boot: I added the platform layer that groups university sites, tuned MySQL queries, moved AI processing off the request path and took part in the Java-to-Kotlin migration. I also built Grafana dashboards on CloudWatch logs to monitor client IPs and API latency.',
    highlights: [
      'Enabled one portal to serve multiple universities by adding a platform layer across the Admin, Manager, and User APIs.',
      'Improved REST API reliability across eight domains by adding automated tests to catch regressions in each feature.',
      'Enabled cross-site content discovery by unifying posts on one board with title and body filters and pinned notices.',
      'Prevented unauthorized access to posts via site permissions and wrote 40 API and query tests for board features and access rules.',
      'Improved maintainability by consolidating seven content-specific visibility tables into one platform-level table.',
      'Reduced unnecessary data processing and cut average researcher name-search time by 64% (5.84 to 2.10 ms) across seven sites by tuning MySQL joins and indexes.',
      'Reduced researcher listing query time from 61 ms to 2.4 ms with a MySQL composite index that cut rows examined by 98%.',
      'Improved query maintainability by reducing GROUP BY columns from seven to three with identical results in 42 cases.',
      'Reduced database load by fixing an N+1 issue during a refactor, replacing two queries per meeting note with two batch queries per page.',
      'Improved cache consistency by invalidating site-specific Redis cache entries on homepage banner creation and deletion.',
      'Improved user experience by queuing AI searches in RabbitMQ so users could keep browsing and retrieve results from Redis by request ID.',
      'Improved code consistency and readability by helping migrate six Spring Boot modules from Java to Kotlin in stages.',
      'Reduced the risk of regressions during the Kotlin migration by updating automated tests to verify existing API behavior.',
      'Improved code maintainability by using jOOQ for complex reads and Spring Data JPA for transactional writes.',
      'Restricted direct changes to entity state by removing setters.',
      'Improved the search experience for users by integrating one AI service to search seven content types across universities.',
      'Enabled designers to update in-app workflow guides without developer intervention by integrating the Google Drive API.',
      'Reduced the risk of discrepancies between API documentation and implementation by adding Spring REST Docs tests to the existing OpenAPI pipeline.',
      'Enhanced security and performance monitoring by charting client IPs and API latency (mean and p95) in Grafana using CloudWatch Logs.',
      'Shared project instructions and reusable Claude Code agent configurations so developers could follow the same conventions.',
      'Streamlined code reviews by adding existing Kotlin style checks to shared Claude Code instructions for use before review.',
    ],
    contributions: [
      'Wrote feature-level tests for REST APIs across eight domains, from patents to grants.',
      'Unified posts from multiple sites on one board with title and body filters and pinned notices.',
      'Integrated an external AI service to search seven types of content across university sites.',
      'Integrated the Google Drive API so designers could update in-app workflow guides without a developer.',
      'Added Spring REST Docs tests to the existing OpenAPI generation pipeline.',
      'Removed setters from entities to restrict direct state changes.',
      'Included existing Kotlin style checks in shared Claude Code instructions so developers could run them before review.',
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
          'I added a platform layer across the Admin, Manager and User APIs, consolidated seven visibility tables into one and restricted posts to users from affiliated sites. I wrote 40 API and query tests covering board features and permissions.',
        result:
          'One portal could serve multiple universities, posts from different sites could be shown on one board, and visibility rules lived in a single table instead of one per content type.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['Site', 'Content', 'Per-content visibility tables'] },
          { label: 'After', tone: 'after', nodes: ['Platform', 'Site', 'Content'] },
          { label: 'Access', nodes: ['Admin / Manager / User API', 'Platform visibility table', 'Posts from affiliated sites'] },
        ],
      },
      {
        id: 'researcher-query',
        timings: [
          { label: 'Mean name search', before: 5.84, after: 2.10 },
          { label: 'Researcher listing', before: 61, after: 2.4 },
        ],
        title: 'Speeding up researcher lookups',
        problem:
          'The researcher search read each researcher’s full employment history to work out their institution, processing far more rows than the result needed and keeping users waiting.',
        decision: 'Query the institution mapping directly, since the search only needs each researcher’s institution.',
        action:
          'I joined institution mappings instead of scanning employment histories and tuned the MySQL indexes. For the listing query, I added a composite index on employment history and site IDs. I also reduced the GROUP BY from seven columns to three.',
        result:
          'Across seven sites, average name-search query time fell 64%, from 5.84 ms to 2.10 ms. The listing query examined 98% fewer rows (174,153 to 3,552) and took 2.4 ms instead of 61 ms. The shorter GROUP BY returned identical results in 42 search scenarios.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['Researcher', 'Full employment history', 'GROUP BY 7 columns'] },
          { label: 'After', tone: 'after', nodes: ['Researcher', 'Institution mapping', 'Composite index', 'GROUP BY 3 columns'] },
        ],
      },
      {
        id: 'meeting-notes-n-plus-one',
        title: 'Removing an N+1 query from meeting notes',
        problem:
          'During a refactor, loading a page of meeting notes ran two related queries per note, so database work grew with page size.',
        action: 'I fetched the related data for the whole page at once instead of note by note.',
        result: 'Related queries dropped from two per note to two per page, reducing database load.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['Page of notes', 'Each note', '2 queries per note'] },
          { label: 'After', tone: 'after', nodes: ['Page of notes', '2 queries per page'] },
        ],
      },
      {
        id: 'async-ai',
        title: 'Taking AI processing off the request path',
        problem:
          'AI tasks ran inside the user’s request, so the API could not respond until the slower AI work finished and users had to wait.',
        action:
          'I queued AI search requests through RabbitMQ and returned a request ID immediately. Clients could use that ID to retrieve completed results from Redis.',
        result:
          'Requests returned without waiting for AI processing to complete, so users could keep working while it ran.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['User request', 'AI processing', 'Response'] },
        ],
        sequence: {
          actors: ['User', 'API', 'Async processing'],
          request: 'Request', submit: 'Queue task', response: 'Return request ID', background: 'Run AI task',
        },
      },
      {
        id: 'kotlin-migration',
        title: 'Migrating mixed modules to Kotlin',
        problem:
          'Six modules mixed Java and Kotlin. The migration needed to preserve existing behavior.',
        action:
          'I helped migrate six Spring Boot modules in stages and updated regression tests to check existing API behavior. I used jOOQ for complex reads and Spring Data JPA for transactional writes, and removed entity setters.',
        result:
          'The team could check for changes in API behavior as each module moved from Java to Kotlin.',
        diagram: [
          { label: 'Timeline', nodes: ['6 mixed modules', 'Incremental conversion and tests', 'API behavior checks'] },
          { label: 'Reads', nodes: ['Query', 'jOOQ'] },
          { label: 'Writes', nodes: ['Command', 'Transactional JPA service'] },
        ],
      },
      {
        id: 'banner-cache',
        title: 'Invalidating cached banners per site',
        problem:
          'Creating or deleting a homepage banner could leave an outdated banner in the site’s Redis cache.',
        action: 'I invalidated the banner cache only for the affected site on creation and deletion.',
        result: 'The homepage reflected additions and removals without clearing other sites’ caches.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['Banner added or deleted', 'Cache unchanged', 'Old banner served'] },
          { label: 'After', tone: 'after', nodes: ['Banner added or deleted', 'Site cache entry evicted', 'New banner served'] },
        ],
      },
      {
        id: 'api-monitoring',
        title: 'Monitoring client IPs and API latency',
        problem: 'There was no dashboard to see which client IPs were calling the APIs or how long each API took.',
        action: 'I charted client IPs and per-API response times (mean and p95) in Grafana using AWS CloudWatch Logs.',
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
    architecture: {
      service: 'Taxi admin service · Kotlin / Spring Boot',
      paths: [
        ['Driver registration', 'Slack actions', 'Updated notification'],
        ['Payment support', 'Retry or refund', 'Ride & settlement sync'],
        ['Settlements', 'Fare & bonus rules', 'Calculated amounts'],
      ],
    },
    summary: 'Taxi operations services, including a standalone admin backend for drivers, trips, payments and settlements.',
    overview:
      'THE SWING runs a taxi service whose operations team and customer support manage drivers, trips, payments and settlements. I built the taxi admin backend as a standalone Spring service starting from an empty repository, using Kotlin, Spring Boot and QueryDSL. My work covered the domain structure, Slack-based driver approval, self-service payment tools for customer support, settlement calculation and deployment through GitHub Actions, AWS ECR and ECS.',
    highlights: [
      'Improved fault isolation by building a standalone Kotlin and Spring Boot service for taxi administration.',
      'Improved maintainability by separating driver, ride, user, and shared infrastructure code into four packages.',
      'Decoupled business logic from external API calls by encapsulating Slack messaging and inter-service communication in dedicated clients.',
      'Enabled operators to approve or reject driver applications directly in Slack by adding buttons that updated the original alert after each decision.',
      'Eliminated developer intervention in routine payment retries and refunds via APIs that synced ride status and updated settlements.',
      'Automated taxi settlement calculations by translating Excel rules for fares, tolls, commissions, and driver bonuses into Kotlin.',
    ],
    contributions: [
      'Separated driver, ride, user and shared infrastructure code into four packages.',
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
          'I built the admin backend as a standalone Spring service from an empty repository, organized it into driver, ride, user and shared infrastructure packages, and put Slack messaging and inter-service communication behind dedicated clients. I deployed it through GitHub Actions to AWS ECR and ECS, tagging images by commit and serializing workflow runs.',
        result:
          'Admin failures were isolated from the main application, and each domain plus each external integration had a clear place in the code.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['Main application', 'Admin features inside'] },
          { label: 'After', tone: 'after', nodes: ['Main application', 'Inter-service client', 'Standalone admin service'] },
          { label: 'Admin domains', nodes: ['Drivers · Trips', 'Users · Shared infrastructure', 'Slack / service clients'] },
          { label: 'Deploy', nodes: ['GitHub Actions', 'ECR (commit tag)', 'ECS'] },
        ],
      },
      {
        id: 'operator-actions',
        title: 'Moving routine decisions to operators and support',
        problem:
          'Driver registration notifications arrived in Slack, but approving or rejecting them required developers to enter the data by hand. Payment retries and refunds also had to go through a developer.',
        action:
          'I added approve and reject actions to the Slack notifications, processed them in the admin backend and updated the Slack message once the action was handled. I also built admin APIs that customer support could use to retry payments and issue refunds themselves. The APIs synchronized ride status across services and updated settlement records.',
        result:
          'Operators handled driver registrations directly in Slack without manual data entry by developers, and customer support resolved routine payment retries and refunds without developer intervention.',
        diagram: [
          { label: 'Driver: before', tone: 'before', nodes: ['Slack notification', 'Developer enters data'] },
          { label: 'Driver: after', tone: 'after', nodes: ['Approve / Reject in Slack', 'Admin backend', 'Slack message updated'] },
          { label: 'Payments: before', tone: 'before', nodes: ['Customer support', 'Developer', 'Retry / refund'] },
          { label: 'Payments: after', tone: 'after', nodes: ['Customer support', 'Admin API', 'Retry / refund'] },
        ],
      },
      {
        id: 'settlement-rules',
        title: 'Turning spreadsheet settlement rules into an API',
        problem: 'Taxi settlement rules were defined in Excel, and calculations followed that spreadsheet rather than the system.',
        action:
          'I translated the spreadsheet rules for fares, tolls, commissions and driver bonuses into Kotlin and exposed the calculations through admin APIs.',
        result: 'Taxi settlement calculations were automated and available from the admin backend.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['Excel rules', 'Settlement calculation'] },
          { label: 'After', tone: 'after', nodes: ['Rules in backend', 'Admin API', 'Settlement result'] },
        ],
      },
    ],
  },
] satisfies Story[]
