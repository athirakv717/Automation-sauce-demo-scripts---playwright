// task 1
// import{test,expect} from "@playwright/test";
// let ab="https://www.saucedemo.com/"
// test('practise 1',async({page})=>{
//   await page.goto(ab);
//   await page.getByPlaceholder("Username").fill("standard_user");
//   await page.getByPlaceholder("Password").fill("secret_sauce");
//   await page.getByRole("button",{name:"Login"}).click();
//   await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
//   await page.waitForTimeout(3000);
// })

// task 2
import{test,expect} from "@playwright/test";
test("practise 2",async({page})=>{
    await page.goto("https://www.saucedemo.com/inventory.html");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button",{name:"Login"}).click();
    await expect(page).getByText("Products").toBeVisible();
    await expect(page.getByRole("button",{name:"Cart, empty"})).toBeVisible();
    let count=
    await page.waitForTimeout(3000);
})