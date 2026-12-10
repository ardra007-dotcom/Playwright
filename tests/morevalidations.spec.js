const {test,expect}=require('@playwright/test');

test("@web Screenshot",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click();
    await page.locator(".error-message-container.error").screenshot({path:'error.png'})
    await expect(page.locator(".error-message-container.error")).toBeVisible();
    await page.screenshot({path:'error1.png'})
})

test("@web Visual comparison",async({page})=>{
await page.goto("https://www.saucedemo.com/");
expect(await page.screenshot()).toMatchSnapshot('saucedemo.png')

})