# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\createbooking.spec.ts >> create booking with static testing
- Location: tests\API\createbooking.spec.ts:3:5

# Error details

```
Error: expect(received).toMatchObject(expected)

- Expected  - 3
+ Received  + 0

  Object {
-   "booking": Object {
    "additionalneeds": "Breakfast",
    "bookingdates": Object {
      "checkin": "2018-01-01",
      "checkout": "2019-01-01",
    },
    "depositpaid": true,
    "firstname": "Jim",
    "lastname": "Brown",
    "totalprice": 111,
-   },
-   "bookingid": 2563,
  }
```

# Test source

```ts
  1  | import {test,expect, request} from "@playwright/test";
  2  | const baseurl = "https://restful-booker.herokuapp.com/booking";
  3  | test("create booking with static testing",async({request})=>
  4  | {
  5  |    const payload= {
  6  |     "firstname" : "Jim",
  7  |     "lastname" : "Brown",
  8  |     "totalprice" : 111,
  9  |     "depositpaid" : true,
  10 |     "bookingdates" : {
  11 |         "checkin" : "2018-01-01",
  12 |         "checkout" : "2019-01-01"
  13 |     },
  14 |     "additionalneeds" : "Breakfast"
  15 | } 
  16 | const Response = await request.post(baseurl,{data:payload});
  17 | const Responsebody = await Response.json();
  18 | console.log(Responsebody);
  19 | 
  20 | expect(Response.status()).toBe(200);
  21 | expect(Response.statusText()).toBe("OK");
  22 | 
  23 | expect(Responsebody).toHaveProperty("booking");
  24 | expect(Responsebody).toHaveProperty("bookingid");
  25 | 
  26 | expect(Responsebody.bookingid).toEqual(expect.any(Number));
  27 | 
  28 | const booking= await Responsebody.booking
  29 | 
> 30 | expect(booking).toMatchObject({
     |                 ^ Error: expect(received).toMatchObject(expected)
  31 |      bookingid: 2563,
  32 |   booking: {
  33 |     firstname: 'Jim',
  34 |     lastname: 'Brown',
  35 |     totalprice: 111,
  36 |     depositpaid: true,
  37 |     bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
  38 |     additionalneeds: 'Breakfast'
  39 |   }
  40 | })
  41 | })
```