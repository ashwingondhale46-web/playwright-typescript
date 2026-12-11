# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\Getbooking.spec.ts >> Get booking test
- Location: tests\API\Getbooking.spec.ts:6:5

# Error details

```
TypeError: Responsebody.status is not a function
```

# Test source

```ts
  1  | import {test,expect,request} from "@playwright/test";
  2  | import fs from "fs"
  3  | 
  4  |  const baseURL = "https://restful-booker.herokuapp.com/booking"
  5  | 
  6  | test('Get booking test',async({request})=>
  7  | {
  8  |  const jsondata = "D:\\PLAYWRIGHT\\tests\\DATA\\Getbooking.json"
  9  |  const payloaddataget = await JSON.parse(fs.readFileSync(jsondata,"utf8"));
  10 | 
  11 |  const Response = await request.get(`${baseURL}/2?id=2`,{data:payloaddataget});
  12 |  const Responsebody = await Response.json();
  13 | console.log(Responsebody);
  14 | 
> 15 | expect(Responsebody.status()).toBe(200);
     |                     ^ TypeError: Responsebody.status is not a function
  16 | expect(Responsebody.statusText()).toBe("OK");
  17 | })
  18 | 
```