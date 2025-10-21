import { Page } from "@playwright/test";
 export class dashboardpage_one {
    page:Page
    constructor(_page:Page){
        this.page=_page
    }
    get dashboard(){
        return this.page.locator("//a[contains(text(),'Dashboard')]")
    }
     get home(){
        return this.page.locator("//a[contains(text(),'Home')]")
    }
     get upload_json(){
        return this.page.locator("//button[contains(text(),'Upload Json')]")
    }
     get close_json(){
        return this.page.locator("//button[@class='btn-close']")
    }
    async dashboarduipage_one(){
    //await this.page.waitForTimeout(2000);
  await this.dashboard.click();
  await this.home.click();
  await this.upload_json.click();
  await this.close_json.click();
  await this.dashboard.click();
   await this.home.click();
 }
}