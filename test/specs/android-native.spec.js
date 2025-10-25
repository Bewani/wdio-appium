//import { expect } from "chai";

//const { expect } = require("chai");

describe('Android native feature', ()=>{

    xit('Access an activity directly', async()=>{
        await driver.startActivity("io.appium.android.apis","io.appium.android.apis.app.AlertDialogSamples");


        //pause 3s
        await driver.pause(3000);
        //assertion
        expect($('//*[@text="App/Alert Dialogs"]')).toBeExisting();

    });

    xit('Working with dialog boxes', async() =>{
        //click on the first dialog
        await $('//*[@resource-id="io.appium.android.apis:id/two_buttons"]').click();

        //Accept the alertBox
        //await driver.acceptAlert();

        //Dismiss alert
        //await driver.dismissAlert();

        //get the alert text
        console.log('Alert text -->', await driver.getAlertText());



        //assertion - Alert box is no longer visible
        await expect($('//*[@resource-id="android:id/title_template"]')).not.exist();

    });

    xit('Vertical scrolling', async()=>{

        await $('~App').click();
        await $('~Activity').click();

        //scroll to the end(this is not stable if element get move)
        //await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollToEnd(1,5)')

        //scroll up untill text is available on the screen
        await $('android=new UiScrollable(new UiSelector().scrollable(true)).scroTextInToView("Secure Surfaces")').click();


        //await $('~Secure Surfaces').click();

        //Assertion
        await expect($('~Secure Dialog').exist());

        






    });

    xit('Horizontal scrolling', async()=>{
        await driver.startActivity("io.appium.android.apis","io.appium.android.apis.view.Gallery1");

        //horizontal scrolling
        await driver.$('android=new UiScrollable(new UiSelector().scrollable(true)).setAsHorizontalList().scrollForward()');

        await driver.pause(3000);

    });

    it('Working with a date picker', async() =>{

        //access the date picker
        await driver.startActivity('io.appium.android.apis','io.appium.android.apis.view.DateWidgets1');
        //get current date

        const date = await $('//*[@resource-id="io.appium.android.apis:id/dateDisplay"]');
        const currentDate = await date.getText();
        

        //scroll right to the next month
        await $('~change the date').click();

        //select the 10th date

        await driver.$('android=new UiScrollable(new UiSelector().scrollable(true)).setAsHorizontalList().scrollForward()');
        await $('//*[@text="10"]').click();
        //click on OK button

        await $('//*[@resource-id="android:id/button1"]').click();



        //verify the updated date
        await expect(await date.getText()).not.toEqual(currentDate);

    });







});