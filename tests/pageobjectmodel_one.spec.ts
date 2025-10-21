import { test, Page, chromium, } from "@playwright/test"
import { loginpagefun_one } from "../pagesone/loginpages_one";
import { navigatinguipage } from "../utility/uihelperpage";
import { personaldetailuipage_one } from "../pagesone/personaldetailspage_one";
import { dashboardpage_one } from "../pagesone/dashboardpages_one";
import fs from "fs"

let page: Page
let testdata : any
test.beforeAll("befor all the methods", async() =>{
    let testdataone=fs.readFileSync("./Testdata_folder/Testdata.json","utf-8")
    testdata=JSON.parse(testdataone)
})
test.beforeEach("start the test cases", async () => {
    // Extend timeout for all tests running this hook by 30 seconds.
    let browser = await chromium.launch({ headless: false })
    let conect = await browser.newContext({recordVideo: {dir: "videossection/"}})
    page = await conect.newPage()
    let navig = new navigatinguipage(page)
    await navig.timeout()
    await navig.navigating_page(testdata.url)
});
function getCurrentDateTime(): string {
  const now = new Date();

  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
  const year = now.getFullYear();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
 // const milliseconds = String(now.getMilliseconds()).padStart(3, '0').slice(0, 2); // Taking first 2 digits for precision

  return `${day}${month}${year}${hours}${minutes}${seconds}`;
}
let datetime=console.log(getCurrentDateTime());

test.afterEach("clearing after each method", async()=>{
    await page.waitForTimeout(5000);
    await page.screenshot({fullPage:true, path:`./screens/screenshots_${getCurrentDateTime()}.jpg`});
     await page.waitForTimeout(2000);
})

test("login into azkasurvey page with page object model", async () => {
    
    let login_one = new loginpagefun_one(page)
    await login_one.login_pages_one(testdata.uname,testdata.pword);
})

test("enter personal details in the page", async () => {
    let login_one = new loginpagefun_one(page)
    await login_one.login_pages_one(testdata.uname,testdata.pword);
    let personal_details_one = new personaldetailuipage_one(page)
    await personal_details_one.personalui_page_one()
})

test("navigating dashboard page and upload json", async () => {
    let login_one = new loginpagefun_one(page)
    await login_one.login_pages_one(testdata.uname,testdata.pword);
    let dashboard_one = new dashboardpage_one(page)
    await dashboard_one.dashboarduipage_one()
})