import{Page,expect,Locator} from '@playwright/test'
export class Loginpage
{
  private readonly page:Page
  //Locators
  private readonly txtemailaddress:Locator
  private readonly txtpassword:Locator
  private readonly btnlogin:Locator
  private readonly txterrormsg:Locator

  //Constructor
  constructor(page:Page)
  {
  this.page=page
  this.txtemailaddress=page.locator("#input-email")
  this.txtpassword=page.locator("#input-password")
  this.btnlogin=page.locator('input[value="Login"]')
  this.txterrormsg=page.locator(".alert.alert-danger.alert-dismissible")
  }

  //Action methods
  async setemailaddress(email:string)
  {
    await this.txtemailaddress.fill(email)
  }
  async setloginpassword(pwd:string)
  {
    await this.txtpassword.fill(pwd)
  }
  async clickloginbtn()
  {
    await this.btnlogin.waitFor({ state: 'visible' });
    await this.btnlogin.click()
  }

  //all in one method
  async login(email:string,password:string)
  {
    await this.setemailaddress(email)
    await this.setloginpassword(password)
    await this.clickloginbtn()
  }
async getloginerrormsg()
{
    return(this.txterrormsg.textContent())
}

}










