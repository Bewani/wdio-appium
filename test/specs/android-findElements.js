//import { expect } from "chai";

//import { expect } from "chai";


describe('Android element test', () =>{

    
    xit('Find elements by accessibility id',async()=>{
        //Find element- by accessibility Id

        const appOption = await $('~App');

        //Click on the element

        await appOption.click();

        //assertion

        const actionBar = await $('~Action Bar');
        await expect(actionBar).toBeExisting();

    });


    xit('Find element by class name', async()=>{
        //Find element by class name

        const className = await $('android.widget.TextView');

        console.log(className.getText());

        //Assertion

        await expect (className).toHaveText('API Demos');
    });

    xit('Finding element by using xpath', async()=>{

        //Find element by xpath (//(tagname[@attribute=value]))

        await $('//android.widget.TextView[@content-desc="Alert Dialogs"]').click();

        //Find by resource ID

        await $('//android.widget.Button[@index="3"]').click();

        //Find element by Text

        await $('//android.widget.TextView[@text="Command two"]').click();

        //Find element by Class - assertion

        const textAssertion = await $('//android.widget.TextView');

        await expect(textAssertion).toHaveText('You selected: 1 , Command two');

    });


    xit('Find elements by UIautomator',async()=>{
        await $('android=new UiSelector().textContains("Alert")').click();

    });

    xit('Find multiple elements', async()=>{

        const expectedList = [
            'API Demos',"Access'ibility",'Accessibility','Animation','App','Content',
            'Graphics','Media','NFC','OS',"Preference",'Text','Views'
        ]
        const actualList = []

        //find multiple elements
        const textList = await $$('android.widget.TextView');

        //loop through them
        for(const element of textList){
            actualList.push(await element.getText());

        }

        //Assert the list
        await expect (actualList).toEqual(expectedList);

    });

    xit('Verify input fields and text', async()=>{

        //access the auto complete screen
        await $('~Views').click();

        await $('~Auto Complete').click();

        await $('~1. Screen Top').click();


        //Enter the country name
        const textfield  = await $('id:io.appium.android.apis:id/edit');
        await textfield.addValue('Sri Lanka');

        //Verify the country has been added
        await expect(textfield).toHaveText('Sri Lanka');
    });

});