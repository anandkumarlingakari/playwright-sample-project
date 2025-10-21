import {Page} from "@playwright/test"
export class loginpagefun_one{
    page:Page
    constructor(_page:Page){
        this.page=_page
    }
    get username(){
        return this.page.getByPlaceholder("Enter Username")
    }
     get password(){
        return this.page.getByPlaceholder("Enter Password")
    }
     get submit(){
        return this.page.locator("//button[@type='submit']")
    }
    async  login_pages_one(uname:string, pword:string) {
    
      await this.username.fill(uname);
        await this.password.fill(pword);
        await this.submit.click();
        await this.page.waitForTimeout(2000);
    
    }
}