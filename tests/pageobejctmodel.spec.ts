import {test, Page,} from "@playwright/test"
import { loginpagefun } from "../pages/loginpages";
import { navigatinguipage}  from "../utility/uihelperpage";
import { personaldetailuipage } from "../pages/personaldetailspage";
import {dashboardpage} from "../pages/dashboardpage";
import { url } from "inspector";



test.beforeEach(async ({ page }, testInfo) => {
  // Extend timeout for all tests running this hook by 30 seconds.
  testInfo.setTimeout(testInfo.timeout + 40000);
});

test("login into azkasurvey page", async({page})=>{
    
    let navig=new navigatinguipage(page)
    await navig.navigating_page()
    let login=new loginpagefun(page)
    await login.login_page();
})

test("enter personal details ui page", async({page})=>{
     let navig=new navigatinguipage(page)
    await navig.navigating_page()
    let login=new loginpagefun(page)
    await login.login_page()
    let personaldet=new personaldetailuipage(page)
    await navig.timeout()
    await personaldet.personalui_page();
})

test("verify the dashboard functinality", async({page})=>{
    let navig=new navigatinguipage(page)
    await navig.navigating_page()
    let login=new loginpagefun(page)
    await login.login_page()
    let dashboardvar=new dashboardpage(page)
    await navig.timeout()
    await dashboardvar.dashboarduipage()
})