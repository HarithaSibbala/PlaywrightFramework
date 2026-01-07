import{Page,expect,Locator} from '@playwright/test'
export class Registrationpage
{
private readonly page:Page
//Locators
private readonly txtfirstname:Locator
private readonly txtlastname:Locator
private readonly txtemail:Locator
private readonly txttelephone:Locator
private readonly txtpassword:Locator
private readonly txtconfirmpassword:Locator
private readonly chkdpolicy:Locator
private readonly btncontinue:Locator
private readonly msgconfirmation:Locator

//Constructor
constructor(page:Page)
{
    //Initialize locators with CSS selector
    this.page=page
    this.txtfirstname=page.locator("#input-firstname")
    this.txtlastname=page.locator("#input-lastname")
    this.txtemail=page.locator("#input-email")
    this.txttelephone=page.locator("#input-telephone")
    this.txtpassword=page.locator("#input-password")
    this.txtconfirmpassword=page.locator("#input-confirm")
    this.chkdpolicy=page.locator("input[value='1'][name='agree']")
    this.btncontinue=page.locator("input[value='Continue']")
    this.msgconfirmation=page.locator("div[id='content'] h1")
}

//Action method
//Firstname
async setfirstname(fname:string):Promise<void>
{
    await this.txtfirstname.fill(fname)
}

//Lastname
async setlastname(lname:string):Promise<void>
{
await this.txtlastname.fill(lname)
}
//Email
async setemail(email:string):Promise<void>
{
    await this.txtemail.fill(email)
}

//Telephone number
async settelephone(tel:string):Promise<void>
{
    await this.txttelephone.fill(tel)
}
//Password
async setpassword(pwd:string):Promise<void>
{
    await this.txtpassword.fill(pwd)
}
//Confirm password
async setconfirmpassword(pwd:string):Promise<void>
{
    await this.txtconfirmpassword.fill(pwd)
}
//Policy check
async setprivacypolicy():Promise<void>
{
    await this.chkdpolicy.check()
}

//Continue button
async clickcontinue():Promise<void>
{
    await this.btncontinue.click()
}

//Confirmation message
async getconfirmationmsg():Promise<string>
{
    return await this.msgconfirmation.textContent()?? ''
}

//Complete Registration workflow instead of seperate methods for each field
async completeregistration(userdata:{firstname:string;lastname:string;email:string;telephone:string;password:string}):Promise<void>
{
    await this.setfirstname(userdata.firstname)
    await this.setlastname(userdata.lastname)
    await this.setemail(userdata.email)
    await this.settelephone(userdata.telephone)
    await this.setpassword(userdata.password)
    await this.setconfirmpassword(userdata.password)
    await this.setprivacypolicy()
    await this.clickcontinue()
    await expect(this.msgconfirmation).toBeVisible()
}

}














