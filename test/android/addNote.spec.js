describe('addNote', () =>{

    it('skip tutorial',  async() => {
        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/btn_start_skip"]').click();

        //Assertion

        await expect($('//*[@text="Add note"]')).toBeDisplayed();

    });

    it('add a note, save changes and verify note', async()=>{
        await $('//*[@text="Add note"]').click();
        await $('//*[@text="Text"]').click();

        await expect($('//*[@Text="Editing"]')).toBeDisplayed();

        //Add note title

        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_title"]').addValue("Fav Animal List");

        //add note body

        await $('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_note"').addValue("Naruto\nOnePiece\nAOT");

        //Save the changes

        await driver.back();
        await driver.back();

        //assertions

        await expect($('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_btn"]')).toBeDisplayed();

        await expect($('//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/view_note"]')).toHaveText("Naruto\nOnePiece\nAOT");






    });

    it('Delete note', async() =>{
        

    })


});