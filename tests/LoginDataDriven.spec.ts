import { test, expect } from '@playwright/test';
import { Loginpage } from '../pages/Loginpage.ts'
import { MyAccountPage } from '../pages/MyAccountPage.ts'
import { Dataprovider } from '../utils/dataproviders';
import { TestConfig } from '../test.config';
import { Homepage } from '../pages/Homepage'


//Load JSON test data logindata.json

const jsonPath="testdata/Logindata.json";
const jsonTestData=Dataprovider.gettestdatafromJson(jsonPath);


for(const data of jsonTestData)
{
   test(`Login Test with JSON Data: ${data.testName} @datadriven`, async({page})=>{

        const config = new TestConfig(); // create instance
        await page.goto(config.appUrl);    // getting appURL from test.config.ts file

        const homePage = new Homepage(page);
        await homePage.clickmyaccount();
        await homePage.clicklogin();

        const loginPage = new Loginpage(page);
        await loginPage.login(data.email, data.password);

        if(data.expected.toLowerCase()==='success')
        {
            const myAccountPage=new MyAccountPage(page);
            const isLoggedIn=await myAccountPage.isMyAccountPageExists();
            expect(isLoggedIn).toBeTruthy();

        }
        else{
            const errorMessage=await loginPage.getloginerrormsg();
            //expect(errorMessage).toBe('Warning: No match for E-Mail Address and/or Password.');
            expect(errorMessage).toContain('Warning: No match');
        }
    })

}



//Load CSV test data logindata.json

const csvPath = "testdata/logindata.csv";
const csvTestData = Dataprovider.gettestdatafromCsv(csvPath);


for(const data of csvTestData)
{
   test(`Login Test with CSV Data: ${data.testName} @datadriven`, async({page})=>{

        const config = new TestConfig(); // create instance
        await page.goto(config.appUrl);    // getting appURL from test.config.ts file

        const homePage = new Homepage(page);
        await homePage.clickmyaccount();
        await homePage.clicklogin();

        const loginPage = new Loginpage(page);
        await loginPage.login(data.email, data.password);

        if(data.expected.toLowerCase()==='success')
        {
            const myAccountPage=new MyAccountPage(page);
            const isLoggedIn=await myAccountPage.isMyAccountPageExists();
            expect(isLoggedIn).toBeTruthy();

        }
        else{
            const errorMessage=await loginPage.getloginerrormsg();
            //expect(errorMessage).toBe('Warning: No match for E-Mail Address and/or Password.');
            expect(errorMessage).toContain('Warning: No match');    
        }
    })

}