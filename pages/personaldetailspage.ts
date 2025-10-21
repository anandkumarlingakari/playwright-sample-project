import {expect, Page} from "@playwright/test"


export class personaldetailuipage{
    page:Page
    constructor(_page:Page){
        this.page=_page
    }
    async personalui_page(){
//await page.waitForTimeout(12000);
 await expect(this.page.getByRole("link", {name:"Personal Details"})).toBeVisible();
 await this.page.getByRole("link", {name:"Personal Details"}).click();
  
  await this.page.getByPlaceholder("Please Enter name").fill("anandone");
  await this.page.locator("[name='gender'][value='male']").click();
  await this.page.getByPlaceholder("Please Enter Address").fill("testing purpose address");
    await this.page.selectOption("//select[@name='state']",[{value: "Andhra Pradesh"}]);
    await this.page.getByPlaceholder("Please Enter Phone").fill("9876543345");
    await this.page.getByPlaceholder("Please Enter Town").fill("hyderabadone");
     await this.page.getByPlaceholder("Please Enter Constituency MLA").fill("KCR");
      await this.page.getByPlaceholder("Please Enter Mandal").fill("RRdist");
      await this.page.getByPlaceholder("Please Enter Constituency MP").fill("KTR");
     await this.page.getByPlaceholder("Please Enter Religion").fill("Hindu");
     await this.page.getByPlaceholder("Please Enter Age").fill("22");
     await this.page.getByPlaceholder("Please Enter Caste").fill("BC-D");
     await this.page.getByPlaceholder("Please Enter Ward").fill("Ward-10");
      await this.page.locator("//button[contains(text(),'Save And Proceed')]").click();
      await this.page.waitForTimeout(2000);
}
}