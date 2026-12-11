import{test,expect}from '@playwright/test';

test('1. add to cart button visible',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/filters_practice');
    const product=page.getByRole('heading',({name:'Product 2'}));
    await expect(product).toBeVisible();
    await page.waitForTimeout(2000);
    const addtocart=page.getByRole('listitem').filter({hasText:'Product 2'})
    await expect(addtocart).toBeVisible();

})
   test('2. Count items not having "Out of stock',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const instock=page.locator('.card').nth(1).getByRole('listitem').filter({hasText:'In stock'});
      await expect(instock).toHaveCount(3);
   })

   test.skip('3. Find items with "In stock"',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const instock=page.locator('.card').nth(1).getByRole('listitem').filter({hasText:'In stock'});
      await expect(instock).toHaveCount(3);

   })

    test('4. Find items with "Out of stock"',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const instock=page.locator('.card').nth(1).getByRole('listitem').filter({hasText:'Out of stock'});
      await expect(instock).toHaveCount(2);
    })

     test('5. Verify elements using data-testid',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const applefruit=page.getByTestId('apple');
      await expect(applefruit).toBeVisible();
      const bananafruit=page.getByTestId('banana');
      await expect(bananafruit).toBeVisible();
      const orangefruit=page.getByTestId('orange');
      await expect(orangefruit).toBeVisible();
    })

     test('6. Count all elements with test ids',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const allelements=page.locator('[data-testid]');
      await expect(allelements).toHaveCount(5);

     })

      test('7.Find "Say goodbye" button for John',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const jhon=page.getByText('👤 John').first();
      await expect(jhon).toBeVisible();
      const goodbye=page.getByRole('listitem').filter({hasText:'👤 John'}).getByRole('button',({name:'Say goodbye'}));
      await expect(goodbye).toBeVisible();
      })

    test('8.Find "Say hello" button for Mary',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const mary=page.getByText('👤 Mary').first();
      await expect(mary).toBeVisible();
      const hello=page.getByRole('listitem').filter({hasText:'👤 Mary'}).getByRole('button',({name:'Say hello'}));
      await expect(hello).toBeVisible();
      })

       test('9.Count "Say hello" buttons for John',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const hellojohn=page.getByRole('listitem').filter({hasText:'👤 John'}).getByRole('button',({name:'Say hello'}));
      await expect(hellojohn).toHaveCount(1);
       })

     test('10.Count "Say goodbye" buttons for Mary',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const goodbyemary=page.getByRole('listitem').filter({hasText:'👤 Mary'}).getByRole('button',({name:'Say goodbye'}));
      await expect(goodbyemary).toHaveCount(1);
       })

    test('11.Count all buttons for John',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      await page.waitForTimeout(2000);
      const allbutton=page.getByRole('listitem').filter({hasText:'👤 John'}).getByRole('button');
      await expect(allbutton).toHaveCount(2);
       })

        test('12.Find "Subscribe" buttons using multiple conditions',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      const subscribe=page.getByRole('button').and(page.getByTitle('Subscribe')).first();
      await expect(subscribe).toBeVisible();
        });

     test('13.Find "Unsubscribe" button',async({page})=>{
      await page.goto('https://sdetqa.vercel.app/filters_practice');
      const unsubscribe=page.getByRole('button').and(page.getByTitle('Unsubscribe'));
      await expect(unsubscribe).toBeVisible();
        });





       



   


