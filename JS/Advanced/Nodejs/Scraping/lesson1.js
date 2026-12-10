// Node.js: scraping a web page

/**
 * There are four steps in scraping
 * 1. Fetching
 * 2. Parsing
 * 3. Selecting
 * 4. Data Massaging (maybe)
 */

//  1. Fetching

/** 
 * Be Polite!
 * 
 * Read the terms of use, read the robots.txt, and check rate limits before scraping ANYONE ELSE's data.
 */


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

/**
 * Network Failures and non-200 responses
 * 
 * Network railures, where the request never met the server.
 * Your wifi is gone, the DNS can't find domains, the server rejects you, or there's a timeout.
 * Fetch will reject the promise and throw an ugly type error that hide the failure reason inside error.cause.
 * By default, fetch can wait a long time. Passing an abort signal will allow you to fail fast and clear any timeout errors instead of hanging.
 * 
 * Non-200 responses, where the server looked out the window, saw you, and locked the entryways. All you hear is a number.
 * 
 * You get a status, headers and an error page as the body"
 * 404 (Not Found)
 * 403 (Forbidden — often means the site blocked your scraper)
 * 429 (Too Many Requests — you hit a rate limit)
 * 500 / 503 (Server Error / Temporarily Unavailable)
 * 
 * Fetch will resolve normally if you don't handle. Check response.ok and handle accordingly.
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

/**
 * Missing Cells and null values
 * 
 * When nothing matches, your selector determines what returns.
 * 1. Browser/jsdom (querySelector): Returns null.
 * 2. Cheerio ($selector): returns an empty collection
 * 
 * Even when a library doesn't crash, returning "" or undefined can corrupt your data quietly.
 * On an empty Cheerio collection, .text() returns "" and .attr('href') returns undefined. No error either way.
 * 
 * When extracting rows, you need to defend against 3 failure points.
 * 1. Container or Cell being undefined
 * 2. Attributes being undefined
 * 3. Text existing but being invalid data (ex. trying to convert characters to numbers)
 * 
 * Guard the element lookup, use optional chaining. Normalize "empty" to null.
 * Wrap risky parsers, a small helper function that returns null on invalid input goes a long way.
 * try/catch only covers parsers that throw (JSON.parse, new URL without a base).
 * Number() and parseFloat() never throw: junk gives NaN. Check for "" and Number.isNaN() yourself.
 *
 * Skip structural junk rows early.
 */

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

/**
 * Data Massaging
 * 
 * Not every shoe fits every foot. Often you'll need to scrape and combine or re-draw data. This is one of those things that requires repetitions, like the gym.
 * You can have AI do it for you, but what do you learn?
 * 
 * Homework: 
 * 1. Create a google sheet, publish it (File → Share → Publish to web), parse the data, and print it out in a CSV.
 * A plain share link opens the editor, which renders with JavaScript, so a parser sees almost nothing.
 * 2. Add two integers to parse and do math with. Render that in a new cell in the CSV.
 * 3. Create a runner that scrapes weather data from a website, rather than an API.
 * First, check the site's robots.txt and terms of use. Many weather sites don't allow scraping. There should be many hobby apps hosted that will.
 * Log the day, the time ran, the temperature, the humidity, and the location.
 * Each time you run, it will write each of those to a column in a row. Each run will own its own row.
 *
 */
