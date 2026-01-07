import fs from 'fs'
import {parse} from 'csv-parse/sync'
export class Dataprovider
{
    //Read data from Json
    static gettestdatafromJson(filepath:string)
    {
       let data:any=JSON.parse(fs.readFileSync(filepath,'utf8') )
       return data
    }

//Read data from CSV
    static gettestdatafromCsv(filepath:string)
    {
        let data:any=parse(fs.readFileSync(filepath),{columns:true,skip_empty_lines:true})
        return data
    }

}


