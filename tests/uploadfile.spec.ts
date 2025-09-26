import {test,expect} from'@playwright/test';
test('uploadfiles',async({page})=>{
    await page.goto('https://qa-automation-practice.netlify.app/file-upload.html');
    await page.locator('#file_upload').click();
    await page.locator('#file_upload').setInputFiles('tests/Drag.spec.ts');
    await page.waitForTimeout(3000);

});