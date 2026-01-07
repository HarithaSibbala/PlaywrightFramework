import { faker } from "@faker-js/faker";
export class randomutil
{
    static getfirstname()
    {
        return faker.person.firstName()
    }
    static getlastname()
    {
        return faker.person.lastName()
    }
    static getfullname()
    {
        return faker.person.fullName()
    }
    static getemail()
    {
        return faker.internet.email()
    }
    static getphonenumber()
    {
        return faker.phone.number()
    }
    static getusername()
    {
        return faker.internet.username()
    }
    static getpassword()
    {
        return faker.internet.password()
    }
    static getrandomcontry()
    {
        return faker.location.country()
    }
    static getrandomstate()
    {
        return faker.location.state()
    }
    static getrandomcity()
    {
        return faker.location.city()
    }
    static getrandompin()
    {
        return faker.location.zipCode()
    }
    static getrandomaddress()
    {
        return faker.location.streetAddress()
    }
    
}












