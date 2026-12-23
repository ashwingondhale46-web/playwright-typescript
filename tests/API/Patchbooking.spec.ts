import {test,expect,request} from "@playwright/test";
import fs from 'fs'
import path from "path";

const basseURL = "https://restful-booker.herokuapp.com/booking"

test('PUT booking testing', async ({ request }) => {

    const authResponse = await request.post('https://restful-booker.herokuapp.com/auth', {
        data: { username: 'admin', password: 'password123' }
    });
    const { token } = await authResponse.json();

   
    const jsondata = path.join(__dirname, '..', 'DATA', 'Patchbooking.json');
    const payloadPUT = JSON.parse(fs.readFileSync(jsondata, 'utf8'));

    
    const Response = await request.patch(`${basseURL}/2`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${token}`
        },
        data: payloadPUT
    });

    expect(Response.status()).toBe(200);
    const Responsebody = await Response.json();
    console.log(Responsebody);
});
