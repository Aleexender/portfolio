import type { Story } from './types'

export default [
  {
    slug: 'percent-hotel',
    architecture: {
      service: 'Percent Hotel · Booking resale',
      paths: [
        ['Homepage', 'City & weekend offers', 'Discounted listings'],
        ['Wishlist', 'MySQL pricing query', 'Current price'],
        ['Transactions', 'History API', 'Purchases & sales'],
      ],
    },
    summary: 'A resale marketplace for non-refundable hotel bookings.',
    overview:
      'Percent Hotel lets guests who hold a non-cancellable hotel booking list it for resale, and lets other users buy it at a discount. It was built by a team of 15 (5 PM, 1 UX/UI, 5 frontend, 4 backend) in the Yanolja backend bootcamp and placed second overall in the final project competition. I led the backend team and owned product search, the home page listings, and the purchase and sale history APIs. After the bootcamp I kept developing and maintaining the service through June 2024 and added wishlists in that period.',
    highlights: [
      'Led the backend team of four on a 15-person booking resale project that placed second overall at Yanolja’s bootcamp.',
      'Continued developing and maintaining the platform through June 2024, adding wishlists and ratings and fixing search bugs.',
      'Let users review purchases and sales through history and detail APIs built with Spring Data JPA and JPQL projections.',
      'Improved listing discoverability by grouping offers by city and highlighting weekend discounts in the homepage API.',
      'Ensured accurate wishlist pricing by calculating scheduled discounts in MySQL at query time based on time left before check-in.',
      'Improved aggregation accuracy by grouping MySQL image joins by product or payment ID to avoid duplicate counts.',
      'Uncovered a gap in discount calculation test coverage: passing H2 tests could not verify MySQL date functions.',
    ],
    contributions: [
      'Kept developing the service through June 2024: wishlists, hotel ratings, and search fixes.',
      'Wrote Spring REST Docs for the payment history, search, and home page APIs.',
      'Added a unique (member_id, product_id) constraint so a user cannot save the same listing twice.',
    ],
    cases: [
      {
        id: 'history-and-home',
        title: 'Transaction history and home page listings',
        problem:
          'Buyers and sellers had no view of their own trades, and the home page had no way to surface resale offers that were still available.',
        decision:
          'The purchase history screen did not need full payment entities. I used regular joins and a JPQL constructor projection in Spring Data JPA to load only the fields needed for the response.',
        action:
          'Built the purchase history, sale history, and sale detail APIs on top of the payment history domain. Built the home page API that returns listings grouped by city and a weekend section, with the discount rate computed in a pricing helper.',
        result:
          'Users can review what they bought and sold, and open a detail page for each sale. The home page shows available offers directly, and the APIs are documented with Spring REST Docs.',
        diagram: [
          { label: 'History', nodes: ['Client', 'History API', 'Payment history service', 'MySQL'] },
          { label: 'Home', nodes: ['Client', 'Product API', 'City & weekend queries', 'MySQL'] },
        ],
      },
      {
        id: 'wishlist-discount',
        timeline: { initial: 'First price', discount: 'Discounted price', threshold: 'Discount starts', end: 'Check-in' },
        title: 'Wishlist prices that follow the discount schedule',
        problem:
          'A seller can set a second, lower price that applies a set number of hours before check-in. A wishlist that stored or reused the first price would show users a stale amount once that window opened.',
        decision: 'Compute the price at read time instead of storing it with the wishlist entry.',
        action:
          'The wishlist query returns the second price when it is set and the current time is past check-in minus the grant period, and the first price otherwise. I later moved it to a paginated native MySQL query that also returns the listing ID. Controller tests assert the ID, hotel name, bed type, and price in the JSON response.',
        result:
          'The wishlist shows the price that applies at the moment of the request, and responses include the listing ID the frontend needs to link to the listing.',
        diagram: [
          { label: 'Pricing', nodes: ['Wishlist read', 'Check discount window', 'Current price'] },
        ],
      },
      {
        id: 'duplicate-join-rows',
        title: 'Duplicate rows from one-to-many joins',
        problem:
          'A hotel has many room images. Search, purchase history, and wishlist queries joined the image table, so one listing came back once per image and was counted multiple times.',
        action:
          'Added GROUP BY on the listing or payment ID to the affected queries. In the wishlist query, the image column is reduced with MAX() so each listing returns one image.',
        result: 'Each listing or transaction appears once in search results, purchase history, and the wishlist.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['1 listing', 'Join N images', 'N rows'] },
          { label: 'After', tone: 'after', nodes: ['1 listing', 'Group by ID', '1 row'] },
        ],
      },
      {
        id: 'h2-mysql-test-gap',
        title: 'A test gap between H2 and MySQL',
        problem:
          'The discount rule in the wishlist query uses MySQL date functions (DATE_SUB, INTERVAL, NOW), but repository tests ran on H2.',
        investigation:
          'The query could not run under H2, so the CASE expression that picks the first or second price was never executed by a test. The controller tests mock the service and only check the response shape.',
        action: 'Recorded the gap in the pull request and noted that covering it requires running those tests against MySQL.',
        result:
          'The review identified a gap in database coverage that passing API tests did not reveal.',
        lesson: 'A test database with a different SQL dialect can leave production queries untested.',
        diagram: [
          { label: 'Production', tone: 'after', nodes: ['Wishlist query', 'MySQL', 'Discount applied'] },
          { label: 'Tests', tone: 'before', nodes: ['Wishlist query', 'H2', 'Not runnable'] },
        ],
      },
    ],
  },
  {
    slug: 'ploutos',
    architecture: {
      service: 'Ploutos · KIS market data',
      paths: [
        ['Daily prices', 'Fill missing dates', 'MySQL'],
        ['Live quotes', 'Refresh every 10 s', 'Redis · 30 s TTL'],
        ['Charts', 'Aggregate OHLCV', 'Five intervals'],
      ],
    },
    summary: 'Stock quote and chart backend for Korean and US equities.',
    overview:
      'Ploutos shows current prices, key indicators, and price charts for KRX, NASDAQ, and NYSE stocks on a stock detail screen. Prices come from the Korea Investment & Securities (KIS) Open API. I built the stock data backend: daily price storage in MySQL, the Redis quote cache, and the chart API. I also set up Claude Code PR reviews in GitHub Actions.',
    highlights: [
      'Ensured access to up-to-date historical stock prices by filling gaps in MySQL price histories with KIS API data.',
      'Reduced KIS API calls by caching quotes in Redis for 30 seconds and refreshing recently viewed stocks every 10 seconds.',
      'Eliminated redundant external API calls by aggregating daily OHLCV data stored in MySQL into five chart intervals on demand.',
      'Prevented duplicate candles and inflated monthly volume by comparing live OHLCV data with the prior trading day.',
      'Improved chart data reliability with premarket regression tests and verified one daily bar per stock across 36 stocks.',
      'Streamlined code reviews by integrating Claude Code into GitHub Actions to flag missing tests and unmet module requirements.',
    ],
    contributions: [
      'Wrote module specs (docs/SPEC-*.md) that define inputs, rules, and acceptance criteria before implementation.',
      'Found and fixed a paging bug that dropped the earliest daily rows for overseas indices and exchange rates.',
    ],
    cases: [
      {
        id: 'daily-price-and-quote-cache',
        title: 'Daily price sync and Redis quote caching',
        problem:
          'Charts and indicators need historical daily prices, and the detail screen polls for current prices. Calling KIS on every request would scale external calls with users and stocks.',
        decision:
          'Store confirmed daily prices in MySQL and read through to KIS only for missing ranges. Serve current prices from Redis, refreshed in the background, so user requests read the cache.',
        action:
          'Daily prices: if stored rows do not cover the requested range, the reader fetches only the missing side from KIS in 100-row pages, skips existing (stock_id, trade_at) rows, and never stores today’s unfinished row. Quotes: a scheduler refreshes recently viewed stocks every 10 seconds under a leader lock and writes them to Redis with a 30-second TTL. On a cache miss, a per-stock lock lets only one request call KIS while others wait for the value.',
        result:
          'Daily price requests reuse stored rows. Clients polling the same stock share a cached quote between refreshes.',
        diagram: [
          { label: 'Daily prices', nodes: ['Chart / quote', 'Daily price reader', 'MySQL', 'KIS if missing'] },
          { label: 'Quotes', nodes: ['Scheduler', 'KIS', 'Redis'] },
          { label: 'Read', nodes: ['Client', 'Quote API', 'Redis'] },
        ],
      },
      {
        id: 'chart-aggregation',
        title: 'On-demand candles for five intervals',
        problem:
          'The chart needs day, week, month, quarter, and year candles. Using KIS weekly and monthly APIs would need a storage schema and sync policy per interval and would multiply external calls.',
        decision:
          'Build every interval from stored daily prices in a pure aggregation step, and treat range (from, to) and interval as separate parameters.',
        action:
          'Daily rows are grouped into ISO weeks, calendar months, quarters, or years: open from the first day, high and low as extremes, close from the last day, and volume as the sum. Ranges are capped at 5 years and default to 2 months so a first load fits in one KIS page. Today’s live quote is appended as a daily row before aggregation, so it merges into the last bucket.',
        result:
          'A single endpoint serves all five intervals without additional KIS calls to change the candle interval.',
        diagram: [
          { label: 'Request', nodes: ['from / to', 'Daily prices', 'Group by interval'] },
          { label: 'Response', nodes: ['OHLCV candles', 'Live candle', 'Avg volume'] },
        ],
      },
      {
        id: 'premarket-duplicate-candle',
        title: 'Duplicate candles from premarket quotes',
        problem:
          'Before the market opens, on holidays, and after the close, KIS returns the previous trading day’s values as the current quote. The chart attached them as a new live candle.',
        investigation:
          'Calling the chart APIs locally against the KIS mock domain at 04:35 showed all 34 Korean stocks with a 10/7 candle identical to 10/6, double-counting monthly volume. Past and future ranges also received today’s candle. The overlapping fix compared the quote’s previous close with the last stored close, but at 15:44 that reference price differed from the stored close for 30 of 35 stocks on the mock domain, so only 5 stocks got today’s candle.',
        decision:
          'Skip the live candle when all five OHLCV values equal the last confirmed candle, and when today falls outside the requested range. Compare amounts with BigDecimal.compareTo because stored prices have four decimals (115100.0000) and KIS returns integers.',
        action:
          'I added regression tests for duplicate candles, mismatched reference prices and out-of-range dates. The fix was merged in PR #53.',
        result:
          'After market close, all 36 Korean stocks had a current daily candle with no duplicates in the KIS mock environment. The next morning, the existing zero-open check filtered out all 36 quotes. Only unit tests reproduced the repeated prior-day values after the fix.',
        lesson:
          'A rule tied to the observed symptom, identical values, held up better than one that depended on a reference price the provider did not keep consistent.',
        diagram: [
          { label: 'Before', tone: 'before', nodes: ['Premarket quote', 'Copy of yesterday', 'Extra candle'] },
          { label: 'After', tone: 'after', nodes: ['Premarket quote', 'Equals last candle?', 'Skip'] },
        ],
      },
      {
        id: 'claude-pr-review',
        title: 'Claude Code PR review workflow',
        problem:
          'Reviews needed to check that each change matched its module spec and had tests, which is slow to do by hand on every push.',
        action:
          'A GitHub Actions workflow runs claude-code-action on non-draft pull requests from the same repository. It reads the diff, the code style and testing sections of CLAUDE.md, and the matching docs/SPEC-*.md, and comments only on bugs, convention violations (including missing *Test classes and acceptance criteria without tests), and over-engineering. It is limited to read-only tools, posts at most 8 inline comments, and never approves or pushes.',
        result:
          'On the premarket fix PR, the review confirmed the changes matched three specs and flagged that ChartRange.contains had no direct boundary test.',
        diagram: [
          { label: 'Trigger', nodes: ['PR opened / updated', 'GitHub Actions', 'Claude Code'] },
          { label: 'Review', nodes: ['Diff + SPEC + CLAUDE.md', 'Inline comments', 'Summary'] },
        ],
      },
    ],
  },
] satisfies Story[]
