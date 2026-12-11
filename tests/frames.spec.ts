import {test,expect}from '@playwright/test'
    test('vaidate the frame',async({page})=>
{
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const totalFrames = page.frames();
    console.log(totalFrames.length);
    expect(totalFrames.length).toBe(7);
    const frame1 = page.frameLocator("//frame[@src='frame_1.html']");
    const textt1 = frame1.locator("input[name='mytext1']");
    await textt1.fill('hello');
    await page.waitForTimeout(3000);

    const frame2 = page.frameLocator("//frame[@src='frame_2.html']");
    const text2 = frame2.locator("input[name='mytext2']");
    await text2.fill('ashwin');
    await page.waitForTimeout(3000);

    const frame3 = page.frameLocator("//frame[@src='frame_3.html']");
    const text3 = frame3.locator("input[name='mytext3']");
    await text3.fill('gondhale');
    await page.waitForTimeout(3000);

    const frame4 = page.frameLocator("//frame[@src='frame_4.html']");
    const text4 = frame4.locator("input[name='mytext4']");
    await text4.fill('automation tester');
    await page.waitForTimeout(3000);
  
    const frame5 = page.frameLocator("//frame[@src='frame_5.html']");
    const text5 = frame5.locator("input[name='mytext5']");
    await text5.fill('manual tester');
    await page.waitForTimeout(3000);

})