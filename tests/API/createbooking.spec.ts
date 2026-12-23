import {test,expect, request} from "@playwright/test";
import fs from "fs"
import path from "path/win32";

const baseurl = "https://restful-booker.herokuapp.com/booking";
test("create booking with static testing",async({request})=>{
 
const jsonfile = path.join(__dirname, '..', 'DATA', 'Createbooking.json');
const payloaddata= JSON.parse(fs.readFileSync(jsonfile,"utf8"))

const Response = await request.post(`${baseurl}`,{data:payloaddata});

const Responsebody = await Response.json();
console.log(Responsebody);


expect(Response.status()).toBe(200);
expect(Response.statusText()).toBe("OK");

expect(Responsebody).toHaveProperty("booking");
expect(Responsebody).toHaveProperty("bookingid");

expect(Responsebody.bookingid).toEqual(expect.any(Number));

const booking= await Responsebody.booking;

expect(booking).toMatchObject({
     
    
    firstname: 'Jim',
    lastname: 'Brown',
    totalprice: 111,
    depositpaid: true,
    bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
    additionalneeds: 'Breakfast'
  
})
})