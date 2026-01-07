import { test, expect } from '@playwright/test'
import { Homepage } from '../pages/Homepage'
import { TestConfig } from '../test.config.ts'
import { Loginpage } from '../pages/Loginpage.ts'
import { MyAccountPage } from '../pages/MyAccountPage.ts'

let config: TestConfig
let loginpage:Loginpage
let homepage:Homepage
let myaccountpage:MyAccountPage

//Hook runs before eat test
test.beforeEach(async({page})=>
{
    config=new TestConfig
    await page.goto(config.appUrl)
    homepage=new Homepage(page)
    loginpage=new Loginpage(page)
    myaccountpage=new MyAccountPage(page)    
})

//cleanup after each test
test.afterEach(async({page})=>
{
    await page.close()
})

test('User login test @master @sanity @regression',async({page})=>
{
    //Navigate Login page via Homepage
   await homepage.clickmyaccount()
   await homepage.clicklogin()
   await page.waitForURL('**/login');

   //Enter valid credentials to login
   await loginpage.setemailaddress(config.email)
   await loginpage.setloginpassword(config.password)
   await loginpage.clickloginbtn()

   //alternative
   //await loginpage.login(config.email,config.password)

   //Verify successful login
   const loggedin=await myaccountpage.isMyAccountPageExists()
   expect(loggedin).toBeTruthy()

}
)












