class Page {
    
    /**
    * Opens a sub page of the page
    * @param path path of the sub page (e.g. /path/to/page.html)
    */
    public static async clickOk () {
        await $('//android.widget.Button[@resource-id="android:id/button2"]').click()
    }
}

export default Page
