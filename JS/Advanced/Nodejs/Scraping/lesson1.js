// Node.js: scraping a web page
// Not written yet. To cover:
// - missing cells → null, not a crash
// - non-200 responses and network failures: a clear error, not a stack trace
// - be polite: robots.txt, rate limits, terms of use

/**
 * There are four steps in scraping
 * 1. Fetching
 * 2. Parsing
 * 3. Selecting
 * 4. Data Massaging (maybe)
 */

//  1. Fetching
/**
 * 1. Fetch: Since Node 18+, fetch is standard in the API. Simple, but does not throw error codes for you unless there's a network failure.
 * Gives you more control with potentially more complexity in decision trade-offs.
 * 
 * 2. Third Party (axios, got, undici): Pre-Node 18, libraries were standard. Many devs still prefer them.
 * Unlike fetch, these (except undici) automatically throw errors.
 * Got handles automatic retries, and manages cookies over multiple requests if you give it a cookie jar (not literally).
 * Node's native fetch is literally powered by undici internally.
 * 
 * 3. Headless browsers (Playwright, Puppeteer): A real invisible (headless) Chrome, Firefox, or Webkit (Safari) browser in the background.
 * The page is loaded, the javascript has run, and the headless browser has the final rendered HTML.
 * Great for scraping from SPAs that don't render on the server-side or pages behind interactive logins.
 * They are slower and bulkier in-comparison to other web fetching methods.
 */

// 2. Parsing

/**
 * Node Needs a parser
 * 
 * 1. String / Regex: Treats HTML as if it were plain text. Attributes can be in any order. 
 * REGEX can break easily unless the pattern is small and predictable.
 * 
 * 2. Cheerio: Lightweight. Builds a static tree in-memory and hands over an api that's walkable with css selectors.
 * No javascript execution, so it's fast.
 * 
 * 3. jsdom: simulates the browser environment in Node.js. Comes with window, document, and some client-side JS runners.
 * Heavier and slower than cheerio. Useful in testing.
 * You have to opt in (runScripts: "dangerously"). Without that, it's a DOM with no JS running.
 */

// 3. Selecting (part of parsing, but big enough to get its own step)

/**
 * Parsing Selectors: 
 * 
 * RegEx only scans flat strings.
 * 
 * 1. Browser: document.querySelectorAll('table.prices td.price')
 * 2. Cheerio: $('table.prices td.price')
 * 3. jsdom: dom.window.document.querySelectorAll('table.prices td.price')
 */

/**
 * Relative Links:
 * 
 * HTML may contain different link formats.
 * 
 * 1. Root-relative: "/pizzas/special/peppertony"
 * 2. Path-relative: "peppertony.html"
 * 3. Protocol-relative: Uses the same protocol as host "//peppertony.com/pizzas/special/peppertony"
 * 4. Absolute: Contains its own protocol and domain. "https://peppertony.com/pizzas/special/peppertony"
 * 
 * To avoid complicated and buggy string manipution and to avoid getting back broken URLs, use: 
 * new URL(href, base) 
 * 
 * Always check for protocol, or you'll potentally scrape unintended mail-to and telephone protocols.
 * 
 * Be Careful. Some anchor tags miss href attributes, new URL(undefined, baseURL) will append undefined to the base URL.
 * 
 * EX: Devs frequently decide to make anchor tags button instead of using a button
 * 
 * The example is a code smell, but it is done often. If you're scraping, watch out.
 * Review accessibility if clarity is needed.
 */

// Returns a URL Object with href https://google.com/search
new URL('/search', 'https://google.com')

// 4. Data Massaging (Arguably where most of the work usually is)

/**
 * Text Clean-up
 * 
 * Look out for:
 * 
 * 1. White-space
 * 2. HTML Entities (&nbsp;, &amp;, etc..)
 * 3. Formatting strings into numbers
 * 
 * Exercise:
 * 
 * If a table cell contains "$1,249.00\u00A0(Sale)" and another contains "Call for price".
 * If you strip everything except digits and dots, what happens to "Call for price" if you don't check for an empty string before calling Number()?
 */