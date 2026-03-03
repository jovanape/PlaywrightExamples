import {test, expect} from '@playwright/test'

test.only("Learning selectors", async ({page}) => {
    // navigate to the webpage - server we just launched
    await page.goto('http://127.0.0.1:5500/clickMe.html')
    await page.pause()

    // 1 Selecting by ID
    await page.locator('#clickButton').click()

    // 2 Selecting by Class
    await page.locator('.button-style').click()

    // 3 Selecting by Tag and Class
    await page.locator('button.button-style').click()

    // 4 Selecting by Attribute value
    await page.locator('[data-action="increment"]').click()
    await page.locator('[role="button"]').click()

    // Even ID and Class are attributes
    await page.locator('[id="clickButton"]').click()
    await page.locator('[class="button-style"]').click()

    // 7 clicks so far

    // 5 Selecting by partial attribute (*= means attribute value contains but)
    await page.locator('[role*="but"]').click()

    // 6 Selecting by text content:
    await page.locator('text="Click Me!"').click()
    // Contains click me, case insensitive
    await page.locator('text=/CLICK ME.*/i').click()
    // Recommendation in Playwright is DIRECT REGEX
    await page.locator('text=/click me/i').click()

    // 7 Combine selectors for precision - Class and Text - Find EXACT text
    await page.locator('.button-style:text("Click Me!")').click()

    // 8 Find elements containing specific text, has-text
    await page.locator('.button-style:has-text("click m")').click()

    // text - exact, has-text - partial

    // 9 Attribute and text combination
    await page.locator('[data-action="increment"]:text("Click Me!")').click()
    await page.locator('[role="button"]:has-text("cli")').click()

    // 10 Playwright Locators Video: 26:15 How to locate selectors... - By Text
    await page.getByText('Click Me!').click();

    // 11 By Role, name is text that is written on button
    await page.getByRole('button', {name: /click me/i}).click()

    // Assert the counter = 17
    await expect(page.locator('#counter')).toContainText('17')


    await page.pause()
})