# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\Patchbooking.spec.ts >> PUT booking testing
- Location: tests\API\Patchbooking.spec.ts:6:5

# Error details

```
Error: ENOENT: no such file or directory, open 'D:\PLAYWRIGHT\PLAYWRIGHT	estsDATAPutbooking.json'
```

# Test source

```ts
  1  | import {test,expect,request} from "@playwright/test";
  2  | import fs from 'fs'
  3  | 
  4  | const basseURL = "https://restful-booker.herokuapp.com/booking"
  5  | 
  6  | test('PUT booking testing',async({request})=>{
  7  | 
  8  |     const jsondata = "D:\PLAYWRIGHT\tests\DATA\Putbooking.json"
> 9  |     const payloadPUT = await JSON.parse(fs.readFileSync(jsondata,'utf8'));
     |                                            ^ Error: ENOENT: no such file or directory, open 'D:\PLAYWRIGHT\PLAYWRIGHT	estsDATAPutbooking.json'
  10 | 
  11 |     const Response = await request.patch(`${basseURL}/2`,{data:payloadPUT})
  12 |     
  13 |     const Responsebody = await Response.json();
  14 |     console.log(Responsebody);
  15 | })
```