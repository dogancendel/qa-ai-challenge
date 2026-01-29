Prompt used to generate dynamic booking test data:

Generate realistic dynamic booking test data for a hotel reservation REST API.

Technical constraints:
- Language: TypeScript
- Test framework: Playwright API testing
- Data generation library: @faker-js/faker

Business constraints:
- Check-in date must be at least tomorrow and within the next 10 days
- Check-out date must be at least 1 day after check-in and within 5 days
- Total price must be between 100 and 2000
- First name and last name must be realistic human names
- Deposit flag should be randomly true or false
- Additional needs should be selected from realistic hotel options

Output:
- Valid JSON structure compatible with Restful Booker API
- Dates must be in YYYY-MM-DD format
- Data must be different on each test run

