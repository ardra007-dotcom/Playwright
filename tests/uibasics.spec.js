const {test,expect}=require('@playwright/test');
//older method of writing test cases
test("first playwright test", async function()
{
})

test("@web browser context playwright test", async({browser})=>{  //fixture that represents any browser
    const context=await browser.newContext(); //create context object using browser
    const page=await context.newPage();//refer new tab
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    console.log(await page.locator(".error-message-container.error").textContent());
    //assertion 1
    await expect(page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service"); //using regex to verify the title of the page
    //assertion 2
    await expect(page.locator(".error-message-container.error")).toContainText("Epic sadface:"); //using regex to verify the title of the page
    //how to user variables instead of hardcoding the values in the test case
    const username=page.locator("#user-name");
    //const password=page.locator("#password");
    const loginButton=page.locator("#login-button");
    await username.fill("");
    await username.fill("standard_user");
    await loginButton.click();
    console.log(await page.locator(".inventory_item_name").first().textContent());
    console.log(await page.locator(".inventory_item_name").last().textContent());
    console.log(await page.locator(".inventory_item_name").nth(1).textContent());
    console.log(await page.locator(".inventory_item_name").allTextContents());
    const product=page.locator(".inventory_item_name");
    const count=await product.count();
    const productName="Sauce Labs Backpack";
    for(let i=0;i<count;i++)
    {
        if(await product.nth(i).textContent()===productName)
        {
            await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click();
            break;
        }
    }
    //await page.pause();
});

test("page playwright test", async ({page})=>{
    //refer to new tab in browser
    await page.goto("https://www.google.com");
    console.log(await page.title());

    //using expect assertion to verify the title of the page
    await expect(page).toHaveTitle("Google");
    //assertion will fail if we give 'google' instead of 'Google'.
    //await page.pause();

});

test.only("ui controls", async ({page})=>{
    await page.goto("https://selenium.qabible.in/index.php");
    await page.locator(".nav-item").nth(1).click();
    await page.locator(".list-group-item").nth(1).click();
    await page.locator("#gridCheck").check();
    expect(await page.locator("#gridCheck").isChecked()).toBeTruthy();
    await page.locator(".list-group-item").nth(2).click();
    await page.locator("#inlineRadio1").check();
    await page.locator("#inlineRadio24").check();
    await expect(page.locator("#inlineRadio24")).toBeChecked();
    await page.locator("//a[normalize-space()='Select Input']").click();
    await page.locator("#single-input-field").selectOption("Red");
    await expect(page.locator("#single-input-field")).toHaveValue("Red");
    await page.locator("//a[normalize-space()='Form Submit']").click();
    await page.locator("#validationCustom01").fill("Ardra");
    await page.locator("#validationCustom02").fill("VA");
    await page.locator("#validationCustomUsername").fill("ardra007");
    await page.locator("#validationCustom03").fill("Dubai");
    await page.locator("#validationCustom04").fill("Dubaii");
    await page.locator("#validationCustom05").fill("501500");
    await page.locator("#invalidCheck").check();
    await page.locator(".btn.btn-primary").click();
    await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!");
    await page.locator("#single-input-field").fill(" hello world");
    await page.locator(".list-group-item").nth(0).click();
    await expect(page.locator("#message-one")).toHaveText("Your Message : hello world");
    await page.locator("#button-one").click();
   // await page.pause();
    
});

test("child window and new tab",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://www.google.com");
    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        page.evaluate(()=>window.open("https://www.saucedemo.com/"))   
    ])
    const newTab=await context.newPage();
    await newTab.goto("https://www.github.com");
    console.log("child window and new tab opened successfully");
    //page.pause();

}
)

//codegen generated code
//npx playwright codegen https://saucedemo.com
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="login-credentials"]').click();
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').dblclick();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-container"]').click();
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('ardra');
  await page.locator('[data-test="firstName"]').press('Tab');
  await page.locator('[data-test="lastName"]').fill('va');
  await page.locator('[data-test="lastName"]').press('Tab');
  await page.locator('[data-test="postalCode"]').fill('345888');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});

test('Special locators',async({page})=>{
await page.goto("https://selenium.qabible.in/index.php");
await page.getByRole("link",{name:"Input Form"}).click();
await page.getByRole("link",{name:"Checkbox Demo"}).click();
await page.getByLabel("Click on this check box").check();
await page.getByRole("link",{name:"Radio Buttons Demo"}).click();
await page.getByLabel("45 to 60").check();
await page.getByRole("link",{name:"Select Input"}).click();
await page.getByLabel("Select Color").selectOption("Red");
await page.getByRole("link",{name:"Form Submit",exact:true}).click();
await page.getByPlaceholder("First name").fill("Ardra");
await page.getByPlaceholder("Last name").fill("VA");
await page.getByPlaceholder("Username").fill("Ardra007");
await page.getByPlaceholder("City").fill("Dubai");
await page.getByPlaceholder("State").fill("Dubai");
await page.getByPlaceholder("Zip").fill("501155");
await page.getByLabel("Agree to terms and conditions").check();
await page.getByRole("button", {name: "Submit form"}).click();
//await page.getByRole("link",{name:"Submit form",exact:true},).click();
await expect(page.getByText("Form has been submitted successfully!"));
await page.getByRole("link",{name:"Simple Form Demo"}).click();
await page.getByPlaceholder("Message").fill("Hello world");
await page.getByRole("button",{name:"Show Message"}).click();
await expect(page.getByText("Your Message : Hello world")).toBeVisible();
//await page.pause();
})

const year=1997
const month=11
const date=12
/*test("Calendar validation",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php");
    await page.getByRole("link",{name:"Date Pickers"}).click();
    await page.getByRole("link",{name:"Bootstrap Date Picker"}).click();
    await page.getByLabel("Enter Date").click();
    await page.locator(".datepicker-days")
})*/
