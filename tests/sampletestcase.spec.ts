import {test, expect, Page} from 'playwright/test';
test.beforeEach(async ({ page }, testInfo) => {
  // Extend timeout for all tests running this hook by 30 seconds.
  testInfo.setTimeout(testInfo.timeout + 90000);
});

test('this is navigation test cases', async({page})=> {
  
await page.goto('https://azkasurvey.com/login');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Login Form/);

});

test('click on login form page', async({page})=>{
    await page.goto('https://azkasurvey.com/login');
    await expect(page).toHaveTitle(/Login Form/);
    await page.getByPlaceholder("Enter Username").fill("anand@azka.com");
    await page.getByPlaceholder("Enter Password").fill("33n2lkfH");
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(4000);
})

test('enter personal details', async({page})=>{
  await page.goto('https://azkasurvey.com/login');
    await expect(page).toHaveTitle(/Login Form/);
    await page.getByPlaceholder("Enter Username").fill("anand@azka.com");
    await page.getByPlaceholder("Enter Password").fill("33n2lkfH");
    await page.locator("//button[@type='submit']").click();
  await page.locator("//div[@class='card-header']//a[contains(text(),'Personal Details')]").click();
  await page.waitForTimeout(2000);
  await page.getByPlaceholder("Please Enter name").fill("anand");
  await page.locator("[name='gender'][value='male']").click();
  await page.getByPlaceholder("Please Enter Address").fill("testing purpose address");
    await page.selectOption("//select[@name='state']",[{value: "Andhra Pradesh"}]);
    await page.getByPlaceholder("Please Enter Phone").fill("9876543345");
    await page.getByPlaceholder("Please Enter Town").fill("hyderabad");
     await page.getByPlaceholder("Please Enter Constituency MLA").fill("KCR");
      await page.getByPlaceholder("Please Enter Mandal").fill("RRdist");
      await page.getByPlaceholder("Please Enter Constituency MP").fill("KTR");
     await page.getByPlaceholder("Please Enter Religion").fill("Hindu");
     await page.getByPlaceholder("Please Enter Age").fill("22");
     await page.getByPlaceholder("Please Enter Caste").fill("BC-D");
     await page.getByPlaceholder("Please Enter Ward").fill("Ward-10");
    await page.waitForTimeout(14000);
    await page.locator("//button[contains(text(),'Save And Proceed')]").click();

})

test("enter all deatails and click on back button", async({page})=>{

  await page.goto('https://azkasurvey.com/login');
    await expect(page).toHaveTitle(/Login Form/);
    await page.getByPlaceholder("Enter Username").fill("anand@azka.com");
    await page.getByPlaceholder("Enter Password").fill("33n2lkfH");
    await page.locator("//button[@type='submit']").click();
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
     await page.locator("//button[contains(text(),'Back')]").click();
})

test("click on dash board button and home", async({page})=>{
    await page.goto('https://azkasurvey.com/login');
    await expect(page).toHaveTitle(/Login Form/);
    await page.getByPlaceholder("Enter Username").fill("anand@azka.com");
    await page.getByPlaceholder("Enter Password").fill("33n2lkfH");
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(2000);
  await page.locator("//div[@class='card-header']//a[contains(text(),'Personal Details')]").click();
  await page.waitForTimeout(2000);
  await page.locator("//a[contains(text(),'Dashboard')]").click();
  await page.locator("//a[contains(text(),'Home')]").click();
  await page.locator("//button[contains(text(),'Upload Json')]").click();
  await page.locator("//button[@class='btn-close']").click();
  await page.locator("//a[contains(text(),'Dashboard')]").click();
   await page.locator("//a[contains(text(),'Home')]").click();
})

