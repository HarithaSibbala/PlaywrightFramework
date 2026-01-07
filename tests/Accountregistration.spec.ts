import { test, expect } from '@playwright/test'
import { Homepage } from '../pages/Homepage'
import { Registrationpage } from '../pages/Registrationpage'
import { randomutil } from '../utils/randomdatagenerator'
import { TestConfig } from '../test.config.ts'

let homepage: Homepage
let registrationpage: Registrationpage
let config: TestConfig

test.beforeEach(async ({ page }) => {
    config = new TestConfig()
    await page.goto(config.appUrl)
    homepage = new Homepage(page)
    registrationpage = new Registrationpage(page)
})

test.afterEach(async ({ page }) => {
    await page.waitForTimeout(4000)
    await page.close()

})

test('User registration test @master @sanity @regression', async ({ }) => {
    await homepage.clickmyaccount()
    await homepage.clickregister()

    //Fill registration page

    await registrationpage.setfirstname(randomutil.getfirstname())
    await registrationpage.setlastname(randomutil.getlastname())
    await registrationpage.setemail(randomutil.getemail())
    await registrationpage.settelephone(randomutil.getphonenumber())
    const password = randomutil.getpassword()
    await registrationpage.setpassword(password)
    await registrationpage.setconfirmpassword(password)
    await registrationpage.setprivacypolicy()
    await registrationpage.clickcontinue()

    //Validating confirmation message
    const confirmationmsg = await registrationpage.getconfirmationmsg()
    expect(confirmationmsg).toContain("Your Account Has Been Created!")


}
)


















