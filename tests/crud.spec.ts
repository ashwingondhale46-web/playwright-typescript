import {test,expect}from '@playwright/test'
    test('vaidate the title',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay.html');
    await page.waitForTimeout(3000);
    const title=page.getByText('Web Table with CRUD');
    await expect(title).toBeVisible();
    const crud=page.locator('#dynamicTable');
    const alicerecord = crud.locator('tbody tr',{hasText:'Alice'});
    const bobrecord=crud.locator('tbody tr',{hasText:'Bob'});
    await expect(alicerecord).toBeVisible();
    await expect(bobrecord).toBeVisible();
    await expect(crud.locator('tbody tr')).toHaveCount(2);
    console.log(await crud.locator('thead th').allInnerTexts()); 
    await expect(crud.locator('thead th')).toHaveText([ '#', 'Name', 'Role', 'Action' ]);
    const newname=page.locator(' #newName');
    const newrole=page.locator('#newRole');
    const addbutton=page.locator('button',{hasText:'Add'});
    await expect(newname).toBeVisible();
    await expect(newname).toBeEnabled();
    await expect(newrole).toBeVisible();
    await expect(newrole).toBeEnabled();
    await expect(addbutton).toBeVisible();
    await expect(addbutton).toBeEnabled();
    await newname.fill('test');
    await newrole.fill('testing');
    await addbutton.click();
    const testrecord=crud.locator('tbody tr',{hasText:'test'});
    await expect(testrecord).toBeVisible();
    await expect(crud.locator('tbody tr')).toHaveCount(3); 

    

})

