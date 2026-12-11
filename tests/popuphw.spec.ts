import {test,expect}from '@playwright/test'
    test('vaidate the title',async({page})=>
{
    await page.goto('https://qaautomationlabs.com/testing/window-popup-modal.php');
    await page.waitForTimeout(3000);

    const popuptext =page.getByRole('button',{name:' Success Modal Popup'});
    await popuptext.click();

    const modaltext = page.getByTestId('modal-success-body');
    await expect(modaltext).toBeVisible();

    const closebtn = page.getByTestId('modal-success-close-btn');
    await expect(closebtn).toBeVisible();
    await closebtn.click();

    const infomodal = page.locator("//button [@data-testid='modal-open-info-btn']");
    await expect(infomodal).toBeVisible();
    await infomodal.click();

    const infoclose = page.locator("//button [@data-testid='modal-info-close-btn']");
    await expect(infoclose).toBeVisible();
    await infoclose.click();
    
    const primarypopup = page.locator("//button [@data-testid='modal-open-primary-btn']");
    await expect(primarypopup).toBeVisible();
    await primarypopup.click();

    const primaryclose = page.locator("//button [@data-testid='modal-primary-close-btn']");
    await expect(primaryclose).toBeVisible();
    await primaryclose.click();

    const errorpopup = page.locator("//button [@data-testid='modal-open-danger-btn']");
    await expect(errorpopup).toBeVisible();
    await errorpopup.click();

    const errorclose = page.locator("//button [@data-testid='modal-danger-close-btn']");
    await expect(errorclose).toBeVisible();
    await errorclose.click();
    

})