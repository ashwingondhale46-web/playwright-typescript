# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\createbooking.spec.ts >> create booking with static testing
- Location: tests\API\createbooking.spec.ts:5:5

# Error details

```
SyntaxError: Unexpected token 'N', "Not Found" is not valid JSON
```

# Test source

```ts
  1  | import {test,expect, request} from "@playwright/test";
  2  | import fs from "fs"
  3  | 
  4  | const baseurl = "https://restful-booker.herokuapp.com/booking";
  5  | test("create booking with static testing",async({request})=>{
  6  |  
  7  | const jsonfile = "D:\\PLAYWRIGHT\\tests\\DATA\\Createbooking.json"
  8  | const payloaddata= JSON.parse(fs.readFileSync(jsonfile,"utf8"))
  9  | 
  10 | const Response = await request.post(`${baseurl}/booking`,{data:payloaddata});
  11 | 
> 12 | const Responsebody = await Response.json();
     |                      ^ SyntaxError: Unexpected token 'N', "Not Found" is not valid JSON
  13 | console.log(Responsebody);
  14 | })
  15 | 
  16 | // expect(Response.status()).toBe(200);
  17 | // expect(Response.statusText()).toBe("OK");
  18 | 
  19 | // expect(Responsebody).toHaveProperty("booking");
  20 | // expect(Responsebody).toHaveProperty("bookingid");
  21 | 
  22 | // expect(Responsebody.bookingid).toEqual(expect.any(Number));
  23 | 
  24 | // const booking= await Responsebody.booking;
  25 | 
  26 | // expect(booking).toMatchObject({
  27 |      
  28 |     
  29 | //     firstname: 'Jim',
  30 | //     lastname: 'Brown',
  31 | //     totalprice: 111,
  32 | //     depositpaid: true,
  33 | //     bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
  34 | //     additionalneeds: 'Breakfast'
  35 |   
  36 | // })
  37 | // })
```