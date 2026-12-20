// practise 1

// import{test,expect} from "@playwright/test";
// test('google',async({page})=>{
//     await page.goto("https://www.google.com/?gfe_rd=cr&ei=FHfQU9CxL5DV8gevv4FQ&gws_rd=ssl");
//     let tit=await page.title();
//     console.log(tit);
//     console.log("current url : ",page.url());
//     await expect(page).toHaveTitle("Google");
//     await page.screenshot({path:"screenshot1.png"});
//     await page.close();
// })

// practise 2

// import{test,expect} from "@playwright/test";
// test('practise 2',async({page})=>{
//     await page.goto("https://www.saucedemo.com/");
//     await page.getByPlaceholder("Username").fill("standard_user");
//     await page.getByPlaceholder("Password").fill("secret_sauce");
//     await page.getByRole("button",{name:"Login"}).click();
//     await expect(page.getByText("Products")).toBeVisible();
//     await page.screenshot({path:"login.png",fullPage:true});
//     await page.waitForTimeout(3000);
// })

// practise 3
// import{test,expect} from "@playwright/test";
// test("practise3",async({page})=>{
//     await page.goto("https://www.saucedemo.com/");
//     await page.getByPlaceholder("Username").fill("standard_user");
//     await page.getByPlaceholder("Password").fill("secret_sauce");
//     await page.getByRole("button",{name:"Login"}).click();
//     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
//     await page.waitForTimeout(3000);
// })

// practise 4
// import{test,expect} from "@playwright/test";
// test("practise4",async({page})=>{
//     await page.goto("https://www.saucedemo.com/");
//     await page.getByPlaceholder("Username").fill("standard_user");
//     await page.getByPlaceholder("Password").fill("secret_sauce");
//     await page.getByRole("button",{name:"Login"}).click();
//     //     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
//     await page.waitForTimeout(3000);
//     let count1=await page.getByRole("button",{name:"Add to cart"}).count();
//     console.log(count1);
// })   

// practise5
// import{test,expect} from "@playwright/test";
// test("practise4",async({page})=>{
//     await page.goto("https://www.saucedemo.com/");
//     await page.getByPlaceholder("Username").fill("standard_user");
//     await page.getByPlaceholder("Password").fill("secret_sauce");
//     await page.getByRole("button",{name:"Login"}).click();
//     let abc=await page.locator('[data-test="inventory-item-name"]');
//     for (let i=0;i<await abc.count();i++)
//     {
//         console.log(await abc.nth(i).textContent() );
//     }
// })    

import{test,expect} from "@playwright/test";
test("practise5",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button",{name:"Login"}).click();
    await page.waitForTimeout(2000);
    let count1=await page.getByRole("button",{name:"Add to cart"}).count();
    console.log(count1);
    for (let i=0;i<count1;i++)
    {
        await page.getByRole("button",{name:"Add to cart"}).nth(0).click();
    }
    await page.waitForTimeout(3000);
    await page.locator('#remove-sauce-labs-onesie').click();
    await expect(page.locator(".shopping_cart_badge")).toHaveText("5");
})





