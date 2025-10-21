import {Page} from "@playwright/test"

export class navigatinguipage{
    page:Page
    constructor(_page:Page){
        this.page=_page
    }

  async navigating_page(url:string) {

  await this.page.goto(url);
  await this.page.waitForTimeout(8000);
  }

  async timeout(){
    await this.page.waitForTimeout(4000);

  }
}