import {test,expect,request} from "@playwright/test";
import fs from 'fs'
import path from "path/win32";

const basseURL = "https://restful-booker.herokuapp.com/booking"

test('PUT booking testing',async({request})=>{

     const jsondata = path.join(__dirname, '..', 'DATA', 'Patchbooking.json');
    const payloadPUT = await JSON.parse(fs.readFileSync(jsondata,'utf8'));

    const Response = await request.patch(`${basseURL}/2`,{data:payloadPUT})
    
    const Responsebody = await Response.json();
    console.log(Responsebody);
})