import {test, expect, Page} from 'playwright/test';
test.beforeEach(async ({ page }, testInfo) => {
  // Extend timeout for all tests running this hook by 30 seconds.
  testInfo.setTimeout(testInfo.timeout + 90000);
});


test("navigating login page and login with credentails",async({page})=>{
  await navigating_page(page)
  await login_page(page)
})

test("enter personal details page click on save button", async({page})=>{
      await navigating_page(page)
  await login_page(page)
    await personaldetailspage(page)
})

test("click on back button after enter personal details page", async({page})=>{
    await navigating_page(page)
  await login_page(page)
    await personaldetailspage(page)
    await backbutton(page)
})


async function navigating_page(page:Page) {

  await page.goto('https://azkasurvey.com/login');
  await page.waitForTimeout(2000);
}

async function login_page(page:Page) {

  await page.getByPlaceholder("Enter Username").fill("anand@azka.com");
    await page.getByPlaceholder("Enter Password").fill("33n2lkfH");
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(2000);

}
async function personaldetailspage(page:Page) {
     await page.waitForTimeout(2000);
  await page.locator("//div[@class='card-header']//a[contains(text(),'Personal Details')]").click();
  await page.getByPlaceholder("Please Enter name").fill("anandone");
  await page.locator("[name='gender'][value='male']").click();
  await page.getByPlaceholder("Please Enter Address").fill("testing purpose address");
    await page.selectOption("//select[@name='state']",[{value: "Andhra Pradesh"}]);
    await page.getByPlaceholder("Please Enter Phone").fill("9876543345");
    await page.getByPlaceholder("Please Enter Town").fill("hyderabadone");
     await page.getByPlaceholder("Please Enter Constituency MLA").fill("KCR");
      await page.getByPlaceholder("Please Enter Mandal").fill("RRdist");
      await page.getByPlaceholder("Please Enter Constituency MP").fill("KTR");
     await page.getByPlaceholder("Please Enter Religion").fill("Hindu");
     await page.getByPlaceholder("Please Enter Age").fill("22");
     await page.getByPlaceholder("Please Enter Caste").fill("BC-D");
     await page.getByPlaceholder("Please Enter Ward").fill("Ward-10");
      await page.locator("//button[contains(text(),'Save And Proceed')]").click();
      await page.waitForTimeout(2000);
    
}
test("click on dashboard button and upload json button", async({page})=>
{
     await navigating_page(page)
  await login_page(page)
    await page.waitForTimeout(2000);
    await Dashboard(page)
    await page.waitForTimeout(2000);
    await home_page(page)
    await page.waitForTimeout(2000);
    await uploadjson_button(page)
    await page.waitForTimeout(2000);
    await cancelupload(page)
})

async function backbutton(page:Page) {
    await page.locator("//button[contains(text(),'Back')]").click();
     await page.waitForTimeout(2000);
}
async function Dashboard(page:Page) {
    await page.locator("//a[contains(text(),'Dashboard')]").click();
    
}
async function home_page(page:Page) {
      await page.locator("//a[contains(text(),'Home')]").click();
    
}

async function uploadjson_button(page:Page) {
    await page.locator("//button[contains(text(),'Upload Json')]").click();
    
}

async function cancelupload(page:Page) {
    await page.locator("//button[@class='btn-close']").click();
    
}
