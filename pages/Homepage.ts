import{Page,expect,Locator} from '@playwright/test'
export class Homepage
{
    private readonly page:Page
    //locators
    private readonly linkmyaccount:Locator
    private readonly linkregister:Locator
    private readonly linklogin:Locator
    private readonly txtsearchbox:Locator
    private readonly btnsearch:Locator

    //constructor
    constructor(page:Page)
    {
        this.page=page
        this.linkmyaccount=page.locator(".fa.fa-user")
        this.linkregister=page.locator("a[href='https://tutorialsninja.com/demo/index.php?route=account/register']")
        this.linklogin=page.locator('a[href*="account/login"]')
        this.txtsearchbox=page.locator(".form-control.input-lg")
        this.btnsearch=page.locator(".fa.fa-search")     
    }
    //action methods

//Check if home page present
async isHomePageExists()
{
    let title:string=await this.page.title()
    if (title)
    {
        return true
    }
    return false
}
//Click My account link
async clickmyaccount()
    {
     try
     {
        await this.linkmyaccount.click()    
        await this.linklogin.waitFor({ state: 'visible' });
     } catch (error) 
     {
        console.log(`Exception occured while clicking 'My account':${error}`)
        throw error
     }   
    }
 // Click Register
async clickregister()
{
    try
    {
        await this.linkregister.click()
    }catch(error)
    {
        console.log(`Exception occured while clicking 'Register':${error}`)
        throw (error)
    }
}

//Click Login 
async clicklogin()
{
    try
    {
        await this.linklogin.click()
    }catch(error)
    {
        console.log(`Exception occured while clicking 'Login':${error}`)
        throw error
    }
}

//Enter product name in searchbox
async enterproductname(pname:string)
{
    try
    {
        await this.txtsearchbox.fill(pname)
    }catch (error)
    {
        console.log(`Exception occure whie entering the product name:${error}`)
        throw error
    }
}

//click the searchbox button
async clicksearchbox()
{
try 
{
    await this.btnsearch.click()
} catch (error)
{
  console.log(`Exception occured while clicking search:${error}`)  
throw error
} 
    
}
}













