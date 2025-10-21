import { Page } from "@playwright/test";
 export class dashboardpage {
    page:Page
    constructor(_page:Page){
        this.page=_page
    }
    async dashboarduipage(){
    await this.page.waitForTimeout(2000);
  await this.page.locator("//a[contains(text(),'Dashboard')]").click();
  await this.page.locator("//a[contains(text(),'Home')]").click();
  await this.page.locator("//button[contains(text(),'Upload Json')]").click();
  await this.page.locator("//button[@class='btn-close']").click();
  await this.page.locator("//a[contains(text(),'Dashboard')]").click();
   await this.page.locator("//a[contains(text(),'Home')]").click();
 }
}