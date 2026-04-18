import {test,expect} from "@playwright/test"
test("demosite",async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form')
    await expect(page).toHaveURL(/demoqa/)
    await expect(page).toHaveTitle(/demosite/)

    await expect(page.locator("#firstName")).toBeVisible()
    await expect(page.locator("#firstName")).toBeEmpty()
    await page.locator("//input[@id='firstName']").fill('Jane')
    await page.locator("//input[@id='lastName']").fill('Doe')
     await expect(page.locator("#lastName")).toHaveValue('Doe')

    await page.locator("//input[@id='userEmail']").fill('janedoe123@gmail.com')

    await page.locator("//input[@id='gender-radio-1']").check()
    await expect(page.locator("#gender-radio-1")).toBeChecked()

    await page.locator("//input[@id='userNumber']").fill('9195558247')

    await page.locator("//input[@id='dateOfBirthInput']").fill('18 Aug 2007')

    await page.locator("//input[@id='subjectsInput']").fill('Java, Testing')

    await page.locator("//input[@id='hobbies-checkbox-2']").check()
    await page.locator("//input[@id='hobbies-checkbox-3']").check()

    await page.locator("//input[@label='Select picture']").click()
    await page.waitForTimeout(10000)

    await page.locator("//textarea[@id='currentAddress']").fill('123 Maple Street, Springfield')
    await page.locator("//input[@id='react-select-3-input']").click()
    await page.locator("//div[text()='Uttar Pradesh']").click()
    await page.locator("//input[@id='react-select-4-input']").click()
    await page.locator("//div[text()='Agra']").click()

    await page.locator("//button[@type='submit']").click()
    await page.waitForTimeout(3000)
    await page.screenshot({path:"screenshot/website02.png"})
    //await expect(page).toHaveScreenshot('website02.png');
    await page.pause()

})    