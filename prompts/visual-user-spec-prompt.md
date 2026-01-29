You are a senior QA Automation Engineer.

Write a Playwright visual regression test in TypeScript that:
- Logs in as a standard user
- Captures a baseline screenshot of the inventory page
- Logs out
- Logs in as a visual user
- Verifies that the inventory page is visually different from the baseline

Requirements:
- Use Playwright's built-in toHaveScreenshot API
- Do NOT use page.screenshot() buffers
- Follow Playwright test best practices
- Keep the test minimal and clean
- Assume login methods already exist in a LoginPage
- Store screenshots using Playwright's snapshot mechanism

Return only the test code.
