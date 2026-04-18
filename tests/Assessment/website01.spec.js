import {test,expect} from "@playwright/test"
test("vtech",async({page})=>{
    await page.goto('https://vinothqaacademy.com/demo-site/')
    await expect(page).toHaveURL(/vinothqaacademy/)
    await expect(page).toHaveTitle(/Demo Site/)
    await expect(page.locator("//label[@for='vfb-5']")).toHaveText(/First Name/);
    await page.locator("//input[@id='vfb-5']").fill('Jane')
    await page.locator("//input[@id='vfb-7']").fill('Doe')
    await expect(page.locator("//input[@id='vfb-5']")).toHaveValue('Jane')

    await page.locator("//input[@id='vfb-31-1']").check()
    await expect(page.locator("//input[@id='vfb-31-1']")).toBeChecked()

    await page.locator("//input[@id='vfb-20-0']").check()
    await page.locator("//input[@id='vfb-20-1']").check()
    await page.locator("//input[@id='vfb-20-4']").check()

    await page.locator("//input[@id='vfb-13-address']").fill('123 Maple Street')
    await page.locator("//input[@id='vfb-13-city']").fill('Springfield')
    await page.locator("//input[@id='vfb-13-state']").fill('Illinois')
    await page.locator("//input[@id='vfb-13-zip']").fill('62704')
    await page.locator("//select[@id='vfb-13-country']").selectOption({value:'United States of America'})

    await page.locator("//input[@id='vfb-14']").fill('janedoe123@gmail.com')
    await page.locator("//input[@id='vfb-18']").fill('04/23/2026')

    await page.locator("//select[@id='vfb-16-hour']").selectOption({value:'05'})
    await page.locator("//select[@id='vfb-16-min']").selectOption({value:'30'})

    await page.locator("//input[@id='vfb-19']").fill('9195558247')

    await page.locator("//textarea[@id='vfb-23']").fill('I want better courses on java')

    await page.locator("//input[@id='vfb-3']").fill('33')
    await expect(page.locator("//input[@id='vfb-4']")).toBeVisible()
    await page.locator("//input[@id='vfb-4']").click()
    await page.waitForTimeout(2000)

    await page.screenshot({path:'screenshot/form-filled.png'})
    //await expect(page).toHaveScreenshot('form-filled.png');
    await page.pause()

})