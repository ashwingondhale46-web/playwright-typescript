import {test,expect,request} from "@playwright/test";
import fs from "fs"
import path from "path/win32";

 const baseURL = "https://restful-booker.herokuapp.com/booking"

test('Get booking test',async({request})=>
{
 const jsondata = path.join(__dirname, '..', 'DATA', 'Getbooking.json');
 const payloaddataget = await JSON.parse(fs.readFileSync(jsondata,"utf8"));

 const Response = await request.get(`${baseURL}/2?id=2`,{data:payloaddataget});
 const Responsebody = await Response.json();
console.log(Responsebody);

expect(Response.status()).toBe(200);
expect(Response.statusText()).toBe("OK");

expect(Responsebody.firstname).toBe('Mary');
expect(Responsebody.lastname).toBe('Smith');

expect(Responsebody).toHaveProperty('bookingdates');
expect(Responsebody).toHaveProperty('depositpaid');
})
