import { test, expect } from '@playwright/test'

test.describe("Learn assetions @assertion_group", () => {
    test("Verify web page behaviour", async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/')

        // 1 To have URL
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/')

        await page.pause()

        // 2 To have title
        await expect(page).toHaveTitle("The Internet")
        await expect(page).toHaveTitle(/.*net/);

    })

    test("Continues with assetions", async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/')

        // 3 Assert visability
        await expect(page.locator('h1')).toBeVisible()
        await page.pause()

        // 4 Assert element to contain text: toContainText
        await expect(page.locator('h2')).toContainText(/.*Available Examples.*/);
        await page.pause()

        // 5 Assert element to have text: toHaveText
        await expect(page.locator('body')).toHaveText(/.*Available Examples.*/);
        await page.pause()
    })


    test("Continues with assetions - part 2", async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/')

        // 6 Assert count
        await expect(page.locator('a')).toHaveCount(46)
        await page.pause()

        // 7 to be checked
        await page.goto("https://the-internet.herokuapp.com/checkboxes")
        await page.getByRole("checkbox").nth(0).check();
        await page.getByRole("checkbox").nth(1).uncheck();

        await expect(page.getByRole("checkbox").nth(0)).toBeChecked();
        await expect(page.getByRole("checkbox").nth(1)).not.toBeChecked();
        await page.pause()
    })

    test("Continues with assetions - part 3", async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/login')

        // 8 have Value
        await page.locator("[name='username']").fill("tomsmith") 
        await expect(page.locator('[name="username"]')).toHaveValue(/.*smith.*/)
        await page.pause()

        // 9 element is enabled
        await expect(page.locator('button[type="submit"]')).toBeEnabled();
        await expect(page.locator('button[type="submit"]')).not.toBeDisabled();
    })

     test("Continues with assetions - part 4", async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com')

        // 10 verify text store in variable
        // first store header text in variable
        // retrying and not retrying assertions (toBe) - check this TODO
        const headerText = await page.locator("h1").textContent()
        expect(headerText).toBe("Welcome to the-internet")
        await page.pause()

        // toBe is strict - can accept string etc. but NOT REGEX!

    })

})