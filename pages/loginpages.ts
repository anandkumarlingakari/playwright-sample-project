import {Page} from "@playwright/test"
export class loginpagefun{
    page:Page
    constructor(_page:Page){
        this.page=_page
    }
    async  login_page() {
    
      await this.page.getByPlaceholder("Enter Username").fill("anand@azka.com");
        await this.page.getByPlaceholder("Enter Password").fill("33n2lkfH");
        await this.page.locator("//button[@type='submit']").click();
        await this.page.waitForTimeout(12000);
    
    }
}