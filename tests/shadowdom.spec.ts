import {test,expect}from '@playwright/test'
    test('vaidate the shadowdom',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay') 
    const shadowheading = page.locator('h3',{hasText:' Shadow DOM'});
    await shadowheading.scrollIntoViewIfNeeded();
    await expect(shadowheading).toBeVisible();

    const shadowhost = page.locator('#shadow_host');
    const shadowhead = shadowhost.locator('#shadow_content');
    const shadow1item = shadowhead.getByText('Mobiles');
    await expect(shadow1item).toBeVisible();
    await page.waitForTimeout(3000);

    const nestedshadowhost = page.locator('#nested_shadow_content');
    const nestedshadow = nestedshadowhost.getByText('Laptops');
    await nestedshadow.scrollIntoViewIfNeeded();
    await expect(nestedshadow).toBeVisible();
    await page.waitForTimeout(3000);

    const blogsite = page.getByRole('link',({name:'Blog',exact:true}));
    await expect(blogsite).toBeVisible();
    await blogsite.click();
    await page.waitForTimeout(3000);
})