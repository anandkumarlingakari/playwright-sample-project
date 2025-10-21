import {expect, Page} from "@playwright/test"


export class personaldetailuipage_one{
    page:Page
    constructor(_page:Page){
        this.page=_page
    }

    get personaldetails(){
        return this.page.getByRole("link", {name:"Personal Details"})
    }
    get name(){
        return this.page.getByPlaceholder("Please Enter name")
    }
    get gender(){
        return this.page.locator("[name='gender'][value='male']")
    }
    get address(){
        return this.page.getByPlaceholder("Please Enter Address")
    }
    get phone_number(){
        return this.page.getByPlaceholder("Please Enter Phone")
    }
    get enter_town(){
        return this.page.getByPlaceholder("Please Enter Town")
    }
    get enter_MLAName(){
        return this.page.getByPlaceholder("Please Enter Constituency MLA")
    }
    get enter_mondel(){
        return this.page.getByPlaceholder("Please Enter Mandal")
    }
     get enter_MP(){
        return this.page.getByPlaceholder("Please Enter Constituency MP")
    }
     get enter_religoin(){
        return this.page.getByPlaceholder("Please Enter Religion")
    }
     get enter_age(){
        return this.page.getByPlaceholder("Please Enter Age")
    }
     get enter_caste(){
        return this.page.getByPlaceholder("Please Enter Caste")
    }
     get enter_ward(){
        return this.page.getByPlaceholder("Please Enter Ward")
    }
     get saveandproceed(){
        return this.page.locator("//button[contains(text(),'Save And Proceed')]")
    }
    async personalui_page_one(){
//await page.waitForTimeout(12000);
 await expect(this.personaldetails).toBeVisible();
 await this.personaldetails.click();
  
  await this.name.fill("anandone");
  await this.gender.click();
  await this.address.fill("testing purpose address");
    await this.page.selectOption("//select[@name='state']",[{value: "Andhra Pradesh"}]);
    await this.phone_number.fill("9876543345");
    await this.enter_town.fill("hyderabadone");
     await this.enter_MLAName.fill("KCR");
      await this.enter_mondel.fill("RRdist");
      await this.enter_MP.fill("KTR");
     await this.enter_religoin.fill("Hindu");
     await this.enter_age.fill("22");
     await this.enter_caste.fill("BC-D");
     await this.enter_ward.fill("Ward-10");
      await this.saveandproceed.click();
      await this.page.waitForTimeout(2000);
}
}